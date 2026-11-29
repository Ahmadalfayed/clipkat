// © 2026 وطن النهار — لوحة الإشراف: البحث عن الأعضاء، فتح حساب أي عضو ورؤية كل مقاطعه، حذف/إخفاء المخالف، الحظر، وسجل الإجراءات.
// كل الطلبات هنا تمر على مسارات /api/admin/* المحمية على الخادم (المشرف فقط).
import { esc, icon, toast, emptyState, openSheet, avatarOf } from '../ui.js';
import { fmtDate, t } from '../i18n.js';
import { pageHead } from './common.js';
import { rq } from '../rtc.js';

export const MOD_REASONS = [['indecent', 'مخالف للآداب'], ['copyright', 'حقوق نشر / علامة مائية'], ['violence', 'عنف'], ['spam', 'سبام'], ['other', 'أخرى']];
const ACTIONS = { delete_video: 'حذف مقطع', hide_video: 'إخفاء مقطع', unhide_video: 'إظهار مقطع', ban_user: 'حظر الحساب', unban_user: 'رفع الحظر', delete_comment: 'حذف تعليق', hide_sound: 'إخفاء صوت' };
const STATUS = { published: 'منشور', draft: 'مسودة', scheduled: 'مجدول' };
const n = (x) => new Intl.NumberFormat('ar-u-nu-latn').format(x || 0);

// نافذة تأكيد الحذف/الإخفاء مع سبب اختياري — تُستخدم هنا ومن صفحة المقطع في التطبيق
export function openModActionSheet(video, { mode = 'delete', onDone } = {}) {
  const del = mode === 'delete';
  const body = document.createElement('form'); body.className = 'mod-form'; body.noValidate = true;
  body.innerHTML = `
    ${video.poster ? `<img class="mod-sheet-poster" src="${esc(video.poster)}" alt="">` : ''}
    <p class="mod-warn">${del ? 'سيُحذف المقطع نهائياً مع ملفاته وتعليقاته وإعجاباته، ولا يمكن التراجع.' : 'سيختفي المقطع عن الجميع ويبقى محفوظاً، ويمكنك إظهاره لاحقاً.'}</p>
    ${video.caption ? `<p class="muted sm mod-cap">«${esc(video.caption.slice(0, 120))}»</p>` : ''}
    <fieldset class="field"><legend>السبب (يصل لصاحب المقطع)</legend>
      <div class="mod-reasons">${MOD_REASONS.map(([id, l], i) => `<label class="mod-reason"><input type="radio" name="reason" value="${id}"${i === 0 ? ' checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>
    </fieldset>
    <label class="field"><span>ملاحظة (اختياري)</span><textarea name="note" rows="2" maxlength="300" placeholder="تفاصيل إضافية للعضو"></textarea></label>
    <div class="mod-sheet-acts"><button type="submit" class="btn block ${del ? 'danger' : 'primary'}">${icon(del ? 'trash' : 'eye', { size: 16 })} ${del ? 'حذف المقطع نهائياً' : 'إخفاء المقطع'}</button>
    <button type="button" class="btn block ghost" data-close>إلغاء</button></div>`;
  const sh = openSheet({ title: del ? 'حذف مقطع مخالف' : 'إخفاء مقطع', body });
  body.addEventListener('submit', async (e) => {
    e.preventDefault(); const fd = new FormData(body); const btn = body.querySelector('[type=submit]'); btn.disabled = true;
    try {
      if (del) await rq('POST', `/admin/videos/${video.id}/delete`, { reason: fd.get('reason'), note: fd.get('note') });
      else await rq('POST', `/admin/videos/${video.id}/hide`, { hidden: true, reason: fd.get('reason'), note: fd.get('note') });
      sh.close(); toast(del ? 'تم حذف المقطع وإشعار صاحبه' : 'تم إخفاء المقطع وإشعار صاحبه', 'ok'); onDone?.();
    } catch (ex) { toast(ex.message === 'notfound' ? 'المقطع غير موجود (ربما حُذف)' : ex.message, 'warn'); btn.disabled = false; }
  });
  return sh;
}

function banSheet(user, onDone) {
  const body = document.createElement('form'); body.className = 'mod-form'; body.noValidate = true;
  body.innerHTML = `<p class="mod-warn">سيُمنع <bdi dir="ltr">@${esc(user.username)}</bdi> من الدخول فوراً، وتختفي مقاطعه وملفه عن العامة. يمكنك رفع الحظر لاحقاً.</p>
    <fieldset class="field"><legend>السبب</legend><div class="mod-reasons">${MOD_REASONS.map(([id, l], i) => `<label class="mod-reason"><input type="radio" name="reason" value="${id}"${i === 0 ? ' checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div></fieldset>
    <label class="field"><span>ملاحظة داخلية (اختياري)</span><textarea name="note" rows="2" maxlength="300"></textarea></label>
    <div class="mod-sheet-acts"><button type="submit" class="btn block danger">حظر الحساب</button><button type="button" class="btn block ghost" data-close>إلغاء</button></div>`;
  const sh = openSheet({ title: 'حظر الحساب', body });
  body.addEventListener('submit', async (e) => {
    e.preventDefault(); const fd = new FormData(body);
    try { await rq('POST', `/admin/users/${user.id}/ban`, { banned: true, reason: fd.get('reason'), note: fd.get('note') }); sh.close(); toast('تم حظر الحساب', 'ok'); onDone?.(); }
    catch (ex) { toast(ex.message === 'cannotBanAdmin' ? 'لا يمكن حظر مشرف' : ex.message, 'warn'); }
  });
}

const userRow = (u) => `<a class="mod-urow card" href="#/moderation/${esc(u.id)}">
  <img class="av" src="${esc(avatarOf(u))}" alt="" width="44" height="44">
  <span class="grow"><b>${esc(u.name)}</b> <bdi dir="ltr" class="muted">@${esc(u.username)}</bdi>
    <small class="muted mod-email" dir="ltr">${esc(u.email || '')}</small></span>
  <span class="mod-badges">${u.role === 'admin' ? '<span class="pill">مشرف</span>' : ''}${u.banned ? '<span class="pill bad">محظور</span>' : ''}${u.private ? '<span class="pill">خاص</span>' : ''}
    <span class="pill">${n(u.videos)} مقطع</span>${u.openReports ? `<span class="pill bad">${n(u.openReports)} بلاغ</span>` : ''}</span>
</a>`;

function videoCard(v, { showUser = false } = {}) {
  const st = v.hidden ? '<span class="pill bad">مخفي</span>' : `<span class="pill">${esc(STATUS[v.status] || v.status)}</span>`;
  return `<article class="mod-vcard card" data-vid="${esc(v.id)}">
    <button class="mod-thumb" type="button" data-play="${esc(v.id)}" aria-label="تشغيل المقطع">${v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy">` : '<span class="mod-nothumb">🎬</span>'}<span class="mod-playic">${icon('play', { size: 22, fill: true })}</span></button>
    <div class="mod-vinfo">
      ${showUser ? `<a href="#/moderation/${esc(v.userId)}" class="mod-vuser"><bdi dir="ltr">@${esc(v.username)}</bdi></a>` : ''}
      <p class="mod-vcap">${esc(v.caption || '— بدون وصف —')}</p>
      <div class="mod-meta">${st}${v.mediaStatus === 'processing' ? '<span class="pill">قيد المعالجة</span>' : ''}${v.reportsOpen ? `<span class="pill bad">${n(v.reportsOpen)} بلاغ مفتوح</span>` : v.reportsTotal ? `<span class="pill">${n(v.reportsTotal)} بلاغ</span>` : ''}</div>
      ${v.reasons?.length ? `<small class="muted">أسباب البلاغ: ${esc(v.reasons.map((r) => t('r_' + r)).join('، '))}</small>` : ''}
      <small class="muted">${esc(fmtDate(v.createdAt))} · ${icon('eye', { size: 12 })} ${n(v.views)} · ♥ ${n(v.likes)} · 💬 ${n(v.comments)}</small>
      <div class="mod-acts">
        ${v.hidden ? `<button class="btn sm ghost" data-unhide="${esc(v.id)}">${icon('eye', { size: 14 })} إظهار</button>` : `<button class="btn sm ghost" data-hide="${esc(v.id)}">إخفاء</button>`}
        <button class="btn sm danger" data-del="${esc(v.id)}">${icon('trash', { size: 14 })} حذف</button>
      </div>
    </div>
  </article>`;
}

function wireVideos(root, videos, rerender) {
  const find = (id) => videos.find((x) => x.id === id);
  root.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-play],[data-del],[data-hide],[data-unhide]'); if (!b) return;
    if (b.dataset.play) {
      const v = find(b.dataset.play); if (!v?.src) { toast('لا يوجد ملف تشغيل لهذا المقطع', 'warn'); return; }
      const box = document.createElement('div'); box.className = 'mod-player';
      box.innerHTML = `<video src="${esc(v.src)}" controls playsinline autoplay ${v.poster ? `poster="${esc(v.poster)}"` : ''}></video>`;
      openSheet({ title: v.caption ? v.caption.slice(0, 40) : 'تشغيل المقطع', body: box, onClose: () => box.querySelector('video')?.pause() });
      return;
    }
    if (b.dataset.del) { openModActionSheet(find(b.dataset.del), { mode: 'delete', onDone: rerender }); return; }
    if (b.dataset.hide) { openModActionSheet(find(b.dataset.hide), { mode: 'hide', onDone: rerender }); return; }
    if (b.dataset.unhide) {
      b.disabled = true;
      try { await rq('POST', `/admin/videos/${b.dataset.unhide}/hide`, { hidden: false }); toast('تم إظهار المقطع', 'ok'); rerender(); } catch (ex) { toast(ex.message, 'warn'); b.disabled = false; }
    }
  });
}

const logList = (log) => log.length ? `<ul class="mod-log">${log.map((x) => `<li><div><b>${esc(ACTIONS[x.action] || x.action)}</b>${x.meta?.username ? ` · <bdi dir="ltr">@${esc(x.meta.username)}</bdi>` : ''}${x.reasonLabel ? ` · ${esc(x.reasonLabel)}` : ''}</div>${x.meta?.caption ? `<div class="muted sm">«${esc(x.meta.caption.slice(0, 80))}»</div>` : ''}${x.note && !x.note.startsWith('report:') ? `<div class="muted sm">${esc(x.note)}</div>` : ''}<small class="muted">${esc(fmtDate(x.createdAt))} · بواسطة <bdi dir="ltr">@${esc(x.admin || '—')}</bdi></small></li>`).join('')}</ul>` : emptyState('لا توجد إجراءات بعد');

export async function render(el, params, ctx) {
  if (!(await ctx.requireLogin())) return;
  if (ctx.me.role !== 'admin') { el.innerHTML = `<div class="page">${pageHead('الإشراف')}${emptyState('هذه الصفحة للمشرفين فقط')}</div>`; return; }
  const userId = params.args[0];
  if (userId) return renderUser(el, userId, ctx);
  const tab = ['search', 'reported', 'log'].includes(params.query.get('tab')) ? params.query.get('tab') : 'search';
  const term = params.query.get('q') || '';
  el.innerHTML = `<div class="page mod-page">${pageHead('إشراف المحتوى')}
    <p class="muted sm">ابحث عن أي عضو أو عميل، افتح حسابه، واحذف أو أخفِ أي مقطع يخالف <a href="/guidelines">إرشادات المجتمع</a>. كل إجراء يُسجَّل ويصل إشعار لصاحب المقطع.</p>
    <div class="seg" role="tablist">
      <a role="tab" href="#/moderation" class="${tab === 'search' ? 'on' : ''}">${icon('search', { size: 15 })} الأعضاء</a>
      <a role="tab" href="#/moderation?tab=reported" class="${tab === 'reported' ? 'on' : ''}">${icon('shield', { size: 15 })} المبلَّغ عنها</a>
      <a role="tab" href="#/moderation?tab=log" class="${tab === 'log' ? 'on' : ''}">السجل</a>
    </div>
    <div id="modBody"><div class="loading"><span class="spinner"></span></div></div></div>`;
  const box = el.querySelector('#modBody');
  try {
    if (tab === 'search') {
      box.innerHTML = `<form class="mod-search" role="search"><input name="q" type="search" value="${esc(term)}" placeholder="اسم المستخدم أو الاسم أو البريد" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button class="btn primary" type="submit">${icon('search', { size: 16 })} بحث</button></form><div id="modRes"></div>`;
      const res = box.querySelector('#modRes');
      const run = async (qq) => {
        res.innerHTML = '<div class="loading"><span class="spinner"></span></div>';
        const d = await rq('GET', '/admin/users?q=' + encodeURIComponent(qq));
        res.innerHTML = d.users.length ? `<p class="muted sm">${qq ? `${n(d.users.length)} نتيجة` : 'أحدث الأعضاء وأكثرهم بلاغات'}</p><div class="mod-ulist">${d.users.map(userRow).join('')}</div>` : emptyState('لا يوجد عضو بهذا البحث');
      };
      box.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const qq = new FormData(e.target).get('q').trim(); history.replaceState(null, '', '#/moderation' + (qq ? '?q=' + encodeURIComponent(qq) : '')); run(qq).catch((ex) => toast(ex.message, 'warn')); });
      await run(term);
    } else if (tab === 'reported') {
      const d = await rq('GET', '/admin/mod/reported');
      box.innerHTML = d.videos.length ? `<div class="mod-vlist">${d.videos.map((v) => videoCard(v, { showUser: true })).join('')}</div>` : emptyState('لا توجد مقاطع مبلَّغ عنها حالياً 👍');
      wireVideos(box, d.videos, () => ctx.rerender());
    } else {
      const d = await rq('GET', '/admin/mod/log?limit=100');
      box.innerHTML = logList(d.log);
    }
  } catch (ex) { box.innerHTML = emptyState('تعذّر التحميل', ex.message); }
}

async function renderUser(el, id, ctx) {
  el.innerHTML = `<div class="page mod-page">${pageHead('حساب العضو')}<div class="loading"><span class="spinner"></span></div></div>`;
  let d; try { d = await rq('GET', `/admin/users/${encodeURIComponent(id)}`); } catch (ex) { el.querySelector('.loading').outerHTML = emptyState(ex.message === 'notfound' ? 'العضو غير موجود' : 'تعذّر التحميل', ex.message); return; }
  const u = d.user; const filt = { all: 'الكل', published: 'منشور', hidden: 'مخفي', draft: 'مسودات', reported: 'مبلَّغ عنه' };
  const counts = { all: d.videos.length, published: d.videos.filter((v) => v.status === 'published' && !v.hidden).length, hidden: d.videos.filter((v) => v.hidden).length, draft: d.videos.filter((v) => v.status !== 'published').length, reported: d.videos.filter((v) => v.reportsTotal).length };
  el.innerHTML = `<div class="page mod-page">${pageHead('حساب العضو')}
    <section class="card mod-profile">
      <div class="mod-phead"><img class="av lg" src="${esc(avatarOf(u))}" alt="" width="64" height="64">
        <div class="grow"><h2>${esc(u.name)}</h2><bdi dir="ltr" class="muted">@${esc(u.username)}</bdi>
          <small class="muted mod-email" dir="ltr">${esc(u.email || '')}</small></div></div>
      ${u.bio ? `<p class="mod-bio">${esc(u.bio)}</p>` : ''}
      <div class="mod-meta">${u.role === 'admin' ? '<span class="pill">مشرف</span>' : ''}${u.banned ? '<span class="pill bad">محظور</span>' : '<span class="pill">نشط</span>'}${u.private ? '<span class="pill">حساب خاص</span>' : ''}<span class="pill">انضم ${esc(fmtDate(u.createdAt))}</span>${u.openReports ? `<span class="pill bad">${n(u.openReports)} بلاغ مفتوح</span>` : ''}</div>
      <div class="mod-acts">
        <a class="btn sm ghost" href="#/profile/${esc(u.id)}">فتح ملفه في التطبيق</a>
        ${u.role !== 'admin' && u.id !== ctx.me.id ? (u.banned ? '<button class="btn sm primary" data-unban>رفع الحظر</button>' : '<button class="btn sm danger" data-ban>حظر الحساب</button>') : ''}
      </div>
    </section>
    <h2 class="sec-title">كل المقاطع (${n(d.videos.length)})</h2>
    <div class="seg mod-filter" role="tablist">${Object.entries(filt).map(([k, l]) => `<button type="button" role="tab" data-f="${k}" class="${k === 'all' ? 'on' : ''}">${esc(l)} <span class="pill">${n(counts[k])}</span></button>`).join('')}</div>
    <div class="mod-vlist" id="modVids">${d.videos.length ? d.videos.map((v) => videoCard(v)).join('') : emptyState('لا توجد مقاطع لهذا العضو')}</div>
    <h2 class="sec-title">سجل الإشراف على هذا الحساب</h2>
    ${logList(d.log)}
  </div>`;
  const list = el.querySelector('#modVids');
  wireVideos(list, d.videos, () => ctx.rerender());
  el.querySelector('.mod-filter').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    el.querySelectorAll('.mod-filter [data-f]').forEach((x) => x.classList.toggle('on', x === b));
    const f = b.dataset.f;
    d.videos.forEach((v) => { const show = f === 'all' || (f === 'published' && v.status === 'published' && !v.hidden) || (f === 'hidden' && v.hidden) || (f === 'draft' && v.status !== 'published') || (f === 'reported' && v.reportsTotal); list.querySelector(`[data-vid="${v.id}"]`)?.toggleAttribute('hidden', !show); });
  });
  el.querySelector('[data-ban]')?.addEventListener('click', () => banSheet(u, () => ctx.rerender()));
  el.querySelector('[data-unban]')?.addEventListener('click', async (e) => {
    if (!confirm('رفع الحظر عن هذا الحساب؟')) return; e.target.disabled = true;
    try { await rq('POST', `/admin/users/${u.id}/ban`, { banned: false }); toast('تم رفع الحظر', 'ok'); ctx.rerender(); } catch (ex) { toast(ex.message, 'warn'); e.target.disabled = false; }
  });
}
