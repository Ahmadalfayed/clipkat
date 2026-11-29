// © 2026 وطن النهار — أدوات الإشراف: البحث عن الأعضاء، عرض كل مقاطع العضو (العامة والخاصة والمسودات)،
// حذف/إخفاء المقاطع المخالفة مع سبب وإشعار لصاحبها، إيقاف/حظر الحسابات، وسجل تدقيق لكل إجراء.
// كل المسارات هنا للمشرف فقط (requireAdmin على الخادم).
import express from 'express';
import { q, tx } from './db.js';
import { requireAdmin } from './auth.js';
import { HttpError, bad, isUuid, str, ms } from './util.js';
import { playUrl } from './media-auth.js';
import { removeVideoFiles } from './uploads.js';
import { notify } from './rentals.js';

export const MOD_REASONS = {
  indecent: 'مخالف للآداب',
  copyright: 'حقوق نشر / علامة مائية',
  violence: 'عنف',
  spam: 'سبام',
  other: 'أخرى'
};
const h = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const uid = (s) => { if (!isUuid(s)) throw bad('bad'); return s; };
const reasonOf = (r) => (Object.hasOwn(MOD_REASONS, r) ? r : 'other');

export async function audit(db, { admin, action, targetUserId = null, videoId = null, reason = null, note = null, meta = {} }) {
  await db.query('insert into moderation_log (admin_id, admin_username, action, target_user_id, video_id, reason, note, meta) values ($1,$2,$3,$4,$5,$6,$7,$8)',
    [admin?.id || null, admin?.username || null, action, targetUserId, videoId, reason, note, JSON.stringify(meta)]);
}

// حذف مقطع بقرار إداري: يمسح الصف (التعليقات والإعجابات والحفظ والتبليغات تُحذف تلقائياً بالمفاتيح)،
// يخفي الأصوات المستخرجة منه، يسجّل في سجل التدقيق، يُشعر صاحبه، ثم يحذف الملفات من القرص.
export async function adminDeleteVideo(admin, videoId, { reason = 'other', note = '' } = {}) {
  const rk = reasonOf(reason); const nt = str(note, 300) || null;
  const v = await tx(async (c) => {
    const row = (await c.query('select v.id, v.user_id, v.video_path, v.video_url, v.poster_url, v.caption, v.status, v.is_hidden, p.username from videos v join profiles p on p.id = v.user_id where v.id = $1 for update of v', [videoId])).rows[0];
    if (!row) throw new HttpError(404, 'notfound');
    const reports = (await c.query("select count(*)::int as n from reports where video_id = $1 and status = 'open'", [videoId])).rows[0].n;
    await audit(c, { admin, action: 'delete_video', targetUserId: row.user_id, videoId, reason: rk, note: nt, meta: { caption: (row.caption || '').slice(0, 160), status: row.status, hidden: row.is_hidden, username: row.username, openReports: reports } });
    await c.query('update sounds set is_hidden = true where source_video_id = $1 and user_id = $2', [videoId, row.user_id]);
    await c.query('delete from videos where id = $1', [videoId]);
    if (row.user_id !== admin.id) {
      const cap = (row.caption || '').trim().slice(0, 40);
      await notify(c, { userId: row.user_id, type: 'system', text: `حذفت إدارة كليب كات مقطعك${cap ? ` «${cap}»` : ''} لمخالفته سياسة المنصة. السبب: ${MOD_REASONS[rk]}${nt ? ` — ${nt}` : ''}. راجع إرشادات المجتمع: https://clipkat.live/guidelines` });
    }
    return row;
  });
  const removed = removeVideoFiles(v);
  console.log(`[moderation] video ${videoId} deleted by admin ${admin.id} (reason ${rk}); files removed: ${removed.length}`);
  return { ok: true, filesRemoved: removed.length };
}

const ADMIN_VIDEO_SQL = `select v.id, v.user_id, v.video_url, v.poster_url, v.caption, v.hashtags, v.status, v.media_status, v.is_hidden, v.views_count, v.created_at, v.scheduled_at,
  (select count(*) from likes l where l.video_id = v.id)::int as likes,
  (select count(*) from comments c where c.video_id = v.id)::int as comments,
  (select count(*) from reports r where r.video_id = v.id)::int as reports_total,
  (select count(*) from reports r where r.video_id = v.id and r.status = 'open')::int as reports_open
  from videos v`;
const mapAdminVideo = (v) => ({ id: v.id, userId: v.user_id, src: v.video_url ? playUrl(v.video_url) : null, poster: v.poster_url || null, caption: v.caption || '', hashtags: v.hashtags || [],
  status: v.status, mediaStatus: v.media_status, hidden: v.is_hidden, views: v.views_count || 0, likes: v.likes, comments: v.comments,
  reportsTotal: v.reports_total, reportsOpen: v.reports_open, createdAt: ms(v.created_at), scheduledAt: ms(v.scheduled_at), username: v.username });
const mapAdminUser = (u) => ({ id: u.id, username: u.username, name: u.name || u.username, email: u.email, bio: u.bio || '', avatar: u.avatar_url || null,
  role: u.is_admin ? 'admin' : 'user', banned: u.is_banned, private: u.is_private, createdAt: ms(u.created_at),
  videos: u.videos ?? undefined, openReports: u.open_reports ?? undefined });
const mapLog = (x) => ({ id: String(x.id), action: x.action, admin: x.admin_username, targetUserId: x.target_user_id, videoId: x.video_id, reason: x.reason, reasonLabel: x.reason ? MOD_REASONS[x.reason] || x.reason : null, note: x.note, meta: x.meta || {}, createdAt: ms(x.created_at) });

export function buildModerationRouter() {
  const r = express.Router();
  r.get('/admin/mod/reasons', requireAdmin, (_req, res) => res.json({ reasons: Object.entries(MOD_REASONS).map(([id, label]) => ({ id, label })) }));

  // البحث عن عضو: اسم المستخدم أو الاسم أو البريد (البريد يظهر للمشرف فقط — هذه المسارات للمشرف وحده)
  r.get('/admin/users', requireAdmin, h(async (req, res) => {
    const term = String(req.query.q || '').trim().replace(/^@/, '').slice(0, 80);
    const like = '%' + term.replace(/[\\%_]/g, (m) => '\\' + m) + '%';
    const rows = (await q(`select p.id, p.username, p.name, p.email, p.bio, p.avatar_url, p.is_admin, p.is_banned, p.is_private, p.created_at,
        (select count(*) from videos v where v.user_id = p.id)::int as videos,
        (select count(*) from reports r where r.target_user_id = p.id and r.status = 'open')::int as open_reports
      from profiles p where $1 = '' or p.username ilike $2 or p.name ilike $2 or p.email ilike $2
      order by (lower(p.username) = lower($1)) desc, open_reports desc, p.created_at desc limit 50`, [term, like])).rows;
    res.json({ users: rows.map(mapAdminUser) });
  }));

  // صفحة العضو للمشرف: بياناته وكل مقاطعه بكل حالاتها
  r.get('/admin/users/:id', requireAdmin, h(async (req, res) => {
    const id = uid(req.params.id);
    const u = (await q('select id, username, name, email, bio, avatar_url, is_admin, is_banned, is_private, created_at from profiles where id = $1', [id])).rows[0];
    if (!u) throw new HttpError(404, 'notfound');
    const videos = (await q(`${ADMIN_VIDEO_SQL} where v.user_id = $1 order by v.created_at desc limit 500`, [id])).rows;
    const log = (await q('select * from moderation_log where target_user_id = $1 order by created_at desc limit 30', [id])).rows;
    const reports = (await q("select count(*)::int as n from reports where target_user_id = $1 and status = 'open'", [id])).rows[0].n;
    res.json({ user: { ...mapAdminUser(u), openReports: reports }, videos: videos.map(mapAdminVideo), log: log.map(mapLog) });
  }));

  // مقاطع عليها تبليغات مفتوحة — للمراجعة أولاً
  r.get('/admin/mod/reported', requireAdmin, h(async (_req, res) => {
    const rows = (await q(`${ADMIN_VIDEO_SQL.replace('from videos v', ', p.username, (select array_agg(distinct r.reason) from reports r where r.video_id = v.id and r.status = \'open\') as reasons from videos v join profiles p on p.id = v.user_id')}
      where exists (select 1 from reports r where r.video_id = v.id and r.status = 'open') order by reports_open desc, v.created_at desc limit 100`)).rows;
    res.json({ videos: rows.map((v) => ({ ...mapAdminVideo(v), reasons: v.reasons || [] })) });
  }));

  r.post('/admin/videos/:id/delete', requireAdmin, h(async (req, res) => {
    res.json(await adminDeleteVideo(req.user, uid(req.params.id), { reason: req.body?.reason, note: req.body?.note }));
  }));

  // إخفاء/إظهار (بديل قابل للتراجع): المقطع يختفي من كل الواجهات العامة ويبقى محفوظاً
  r.post('/admin/videos/:id/hide', requireAdmin, h(async (req, res) => {
    const id = uid(req.params.id); const hidden = req.body?.hidden !== false;
    const rk = hidden ? reasonOf(req.body?.reason) : null; const nt = str(req.body?.note, 300) || null;
    const out = await tx(async (c) => {
      const v = (await c.query('select id, user_id, caption, is_hidden from videos where id = $1 for update', [id])).rows[0];
      if (!v) throw new HttpError(404, 'notfound');
      await c.query('update videos set is_hidden = $2 where id = $1', [id, hidden]);
      if (hidden) await c.query("update reports set status = 'actioned', action = 'hide_video', reviewed_by = $2, reviewed_at = now() where video_id = $1 and status = 'open'", [id, req.user.id]);
      await audit(c, { admin: req.user, action: hidden ? 'hide_video' : 'unhide_video', targetUserId: v.user_id, videoId: id, reason: rk, note: nt, meta: { caption: (v.caption || '').slice(0, 160) } });
      if (v.user_id !== req.user.id && hidden !== v.is_hidden) {
        const cap = (v.caption || '').trim().slice(0, 40);
        await notify(c, { userId: v.user_id, type: 'system', text: hidden
          ? `أخفت إدارة كليب كات مقطعك${cap ? ` «${cap}»` : ''} عن العامة لمخالفته سياسة المنصة. السبب: ${MOD_REASONS[rk]}${nt ? ` — ${nt}` : ''}.`
          : `أعادت إدارة كليب كات إظهار مقطعك${cap ? ` «${cap}»` : ''} ✅` });
      }
      return { hidden };
    });
    res.json({ ok: true, ...out });
  }));

  // إيقاف/حظر حساب (أو رفعه). الحظر يُبطل كل جلسات العضو فوراً. لا يمكن حظر مشرف.
  r.post('/admin/users/:id/ban', requireAdmin, h(async (req, res) => {
    const id = uid(req.params.id); const banned = req.body?.banned !== false;
    const rk = banned ? reasonOf(req.body?.reason) : null; const nt = str(req.body?.note, 300) || null;
    await tx(async (c) => {
      const u = (await c.query('select id, username, is_admin, is_banned from profiles where id = $1 for update', [id])).rows[0];
      if (!u) throw new HttpError(404, 'notfound');
      if (u.is_admin || u.id === req.user.id) throw new HttpError(400, 'cannotBanAdmin');
      await c.query(`update profiles set is_banned = $2${banned ? ', token_version = token_version + 1' : ''} where id = $1`, [id, banned]);
      await audit(c, { admin: req.user, action: banned ? 'ban_user' : 'unban_user', targetUserId: id, reason: rk, note: nt, meta: { username: u.username } });
      if (!banned && u.is_banned) await notify(c, { userId: id, type: 'system', text: 'تم رفع الإيقاف عن حسابك في كليب كات. نرجو الالتزام بإرشادات المجتمع.' });
    });
    res.json({ ok: true, banned });
  }));

  r.get('/admin/mod/log', requireAdmin, h(async (req, res) => {
    const limit = Math.min(200, Math.max(1, Number(req.query.limit) || 50));
    res.json({ log: (await q('select * from moderation_log order by created_at desc limit $1', [limit])).rows.map(mapLog) });
  }));
  return r;
}
