// © 2026 وطن النهار — أدوات الإشراف: البحث عن الأعضاء، رؤية كل مقاطع العضو، حذف/إخفاء المقطع المخالف مع سبب وإشعار وسجل تدقيق، الحظر — للمشرف فقط
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import pg from 'pg';

const DB = process.env.TEST_DATABASE_URL;
if (!DB || !/_test(\?|$)/.test(DB)) throw new Error('Set TEST_DATABASE_URL to a database whose name ends with _test');
const PORT = 39500 + crypto.randomInt(0, 400);
const BASE = `http://127.0.0.1:${PORT}/api`;
const ADMIN = { email: `admin-${crypto.randomUUID()}@test.local`, password: crypto.randomBytes(18).toString('base64url') };
const here = path.dirname(new URL(import.meta.url).pathname);
const SAMPLE = path.join(here, '../../web/media/videos/coffee.mp4');
const upl = fs.mkdtempSync(path.join(os.tmpdir(), 'ck-mod-'));
const fx = fs.mkdtempSync(path.join(os.tmpdir(), 'ck-mod-fx-'));
let srv, db;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class Client {
  constructor() { this.cookie = ''; }
  async req(method, p, body, { form } = {}) {
    const h = { 'X-CK': '1' }; if (this.cookie) h.cookie = this.cookie;
    let b; if (form) b = form; else if (body !== undefined) { h['Content-Type'] = 'application/json'; b = JSON.stringify(body); }
    const res = await fetch(BASE + p, { method, headers: h, body: b });
    const sc = res.headers.get('set-cookie'); if (sc) this.cookie = sc.split(';')[0];
    let json = null; try { json = await res.json(); } catch {}
    return { status: res.status, body: json };
  }
  get(p) { return this.req('GET', p); } post(p, b = {}) { return this.req('POST', p, b); } del(p) { return this.req('DELETE', p); }
}
let n = 0;
async function user(prefix) {
  const c = new Client(); const name = `${prefix}${++n}${crypto.randomBytes(2).toString('hex')}`;
  const r = await c.post('/auth/signup', { email: `${name}@test.local`, username: name, name, password: 'pass-' + crypto.randomBytes(8).toString('hex') });
  assert.equal(r.status, 201, JSON.stringify(r.body)); c.me = r.body.user; return c;
}
async function upload(c, caption, { file = SAMPLE, type = 'video/mp4', name = 'v.mp4', ...extra } = {}) {
  const fd = new FormData();
  fd.append('file', new Blob([fs.readFileSync(file)], { type }), name);
  fd.append('caption', caption);
  for (const [k, v] of Object.entries(extra)) fd.append(k, v);
  const r = await c.req('POST', '/videos', undefined, { form: fd });
  assert.equal(r.status, 201, JSON.stringify(r.body)); return r.body;
}
// كل ملفات المقطع على القرص (باسم معرّفه) في مجلدي الفيديو والصور لصاحبه
const filesOf = (v) => ['videos', 'images'].flatMap((k) => { const d = path.join(upl, k, v.userId); try { return fs.readdirSync(d).filter((f) => f.includes(v.id)).map((f) => `${k}/${f}`); } catch { return []; } });
const count = async (table, id) => Number((await db.query(`select count(*) as n from ${table} where video_id = $1`, [id])).rows[0].n);

before(async () => {
  const cl = new pg.Client({ connectionString: DB }); await cl.connect();
  await cl.query('drop schema public cascade; create schema public;'); await cl.end();
  srv = spawn(process.execPath, ['src/index.js'], { cwd: path.join(here, '..'), env: { ...process.env, PORT: String(PORT), DATABASE_URL: DB, JWT_SECRET: crypto.randomBytes(32).toString('hex'), UPLOAD_DIR: upl,
    ADMIN_EMAIL: ADMIN.email, ADMIN_PASSWORD: ADMIN.password, RATE_AUTH_MAX: '500', RATE_API_MAX: '5000', LIVEKIT_URL: '', TRANSCODE_POLL_MS: '400' }, stdio: ['ignore', 'pipe', 'pipe'] });
  srv.stderr.on('data', (d) => process.stderr.write(d));
  await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('server start timeout')), 30000); srv.stdout.on('data', (d) => { if (String(d).includes('listening')) { clearTimeout(t); ok(); } }); srv.on('exit', (c) => no(new Error('server exited ' + c))); });
  db = new pg.Client({ connectionString: DB }); await db.connect();
});
after(async () => { await db?.end(); srv?.kill('SIGTERM'); fs.rmSync(upl, { recursive: true, force: true }); fs.rmSync(fx, { recursive: true, force: true }); });
const REPORT_REASON = 'nudity';
const admin = async () => { const a = new Client(); assert.equal((await a.post('/auth/login', ADMIN)).status, 200); a.me = (await a.get('/auth/me')).body?.user; return a; };

test('every moderation endpoint is admin-only (401 guest, 403 member)', async () => {
  const m = await user('mem'); const v = await upload(m, 'x');
  const calls = [['GET', '/admin/users?q=a'], ['GET', `/admin/users/${m.me.id}`], ['GET', '/admin/mod/reported'], ['GET', '/admin/mod/log'], ['GET', '/admin/mod/reasons'],
    ['POST', `/admin/videos/${v.id}/delete`, { reason: 'spam' }], ['POST', `/admin/videos/${v.id}/hide`, { hidden: true }], ['POST', `/admin/users/${m.me.id}/ban`, { banned: true }]];
  const other = await user('oth');
  for (const [mth, p, b] of calls) {
    assert.equal((await new Client().req(mth, p, b)).status, 401, `guest ${p}`);
    assert.equal((await other.req(mth, p, b)).status, 403, `member ${p}`);
  }
  assert.equal((await other.get(`/videos/${v.id}`)).body?.id, v.id, 'video untouched');
  assert.equal(Number((await db.query('select count(*) n from moderation_log')).rows[0].n), 0);
});

test('search by username / name / email; member view lists ALL videos (public, hidden, drafts) with counts and signed playback', async () => {
  const a = await admin(); const m = await user('findme'); const fan = await user('fan');
  const pub = await upload(m, 'منشور عام'); const draft = await upload(m, 'مسودة', { status: 'draft' }); const hid = await upload(m, 'سيخفى');
  await a.post(`/admin/videos/${hid.id}/hide`, { hidden: true, reason: 'spam' });
  await fan.post(`/videos/${pub.id}/like`); await fan.post(`/videos/${pub.id}/comments`, { text: 'حلو' });
  await fan.post('/reports', { type: 'video', id: pub.id, reason: REPORT_REASON });
  for (const term of [m.me.username, m.me.username.toUpperCase(), '@' + m.me.username, `${m.me.username}@test.local`]) {
    const r = await a.get('/admin/users?q=' + encodeURIComponent(term)); assert.equal(r.status, 200);
    assert.equal(r.body.users[0].id, m.me.id, term); assert.equal(r.body.users[0].email, `${m.me.username}@test.local`); assert.equal(r.body.users[0].videos, 3);
  }
  assert.equal((await a.get('/admin/users?q=' + encodeURIComponent('%'))).status, 200);
  const d = (await a.get(`/admin/users/${m.me.id}`)).body;
  assert.equal(d.user.username, m.me.username); assert.equal(d.videos.length, 3);
  const byId = Object.fromEntries(d.videos.map((v) => [v.id, v]));
  assert.equal(byId[draft.id].status, 'draft'); assert.equal(byId[hid.id].hidden, true);
  assert.equal(byId[pub.id].likes, 1); assert.equal(byId[pub.id].comments, 1); assert.equal(byId[pub.id].reportsOpen, 1);
  assert.match(byId[pub.id].src, /^\/vs\//);
  const rep = (await a.get('/admin/mod/reported')).body.videos; assert.ok(rep.some((v) => v.id === pub.id && v.username === m.me.username && v.reasons.length));
  // البريد لا يظهر في واجهات الأعضاء العادية
  const pubProfile = await fan.get(`/profiles/${m.me.id}`); assert.ok(!JSON.stringify(pubProfile.body || {}).includes('@test.local'));
});

test('admin delete: removes row, files, comments/likes/reports, SSR page + sitemap; notifies owner with reason; writes audit log', async () => {
  const a = await admin(); const m = await user('viol'); const fan = await user('fan');
  const v = await upload(m, 'مقطع مخالف للحذف'); await sleep(300);
  assert.ok(filesOf(v).length >= 1);
  await fan.post(`/videos/${v.id}/like`); await fan.post(`/videos/${v.id}/comments`, { text: 'تعليق' });
  await fan.post('/reports', { type: 'video', id: v.id, reason: REPORT_REASON });
  const root = BASE.replace(/\/api$/, '');
  assert.equal((await fetch(`${root}/video/${v.id}`)).status, 200);
  assert.ok((await (await fetch(`${root}/sitemap.xml`)).text()).includes(`/video/${v.id}`));
  const r = await a.post(`/admin/videos/${v.id}/delete`, { reason: 'copyright', note: 'إعادة رفع من تيك توك' });
  assert.equal(r.status, 200, JSON.stringify(r.body)); assert.ok(r.body.filesRemoved >= 1);
  assert.deepEqual(filesOf(v), []);
  for (const t of ['videos', 'likes', 'comments', 'reports']) assert.equal(Number((await db.query(`select count(*) n from ${t} where ${t === 'videos' ? 'id' : 'video_id'} = $1`, [v.id])).rows[0].n), 0, t);
  assert.equal((await fetch(`${root}/video/${v.id}`)).status, 404);
  assert.ok(!(await (await fetch(`${root}/sitemap.xml`)).text()).includes(v.id));
  assert.equal((await fan.get(`/videos/${v.id}`)).body, null);
  const notes = (await m.get('/notifications')).body.notifications.filter((x) => x.type === 'system');
  assert.ok(notes.some((x) => x.text.includes('حقوق نشر') && x.text.includes('إعادة رفع من تيك توك') && x.text.includes('مقطع مخالف')), JSON.stringify(notes));
  const log = (await a.get('/admin/mod/log')).body.log.find((x) => x.videoId === v.id);
  assert.equal(log.action, 'delete_video'); assert.equal(log.reason, 'copyright'); assert.equal(log.admin, a.me.username); assert.equal(log.targetUserId, m.me.id); assert.equal(log.meta.openReports, 1); assert.ok(log.createdAt);
  assert.equal((await a.post(`/admin/videos/${v.id}/delete`, {})).status, 404);
  assert.equal((await a.post('/admin/videos/nope/delete', {})).status, 400);
  // سبب غير معروف → «أخرى»؛ والحذف عبر DELETE /videos/:id للمشرف يُسجَّل أيضاً
  const v2 = await upload(m, 'ثاني'); assert.equal((await a.post(`/admin/videos/${v2.id}/delete`, { reason: '<script>' })).status, 200);
  assert.equal((await a.get('/admin/mod/log')).body.log.find((x) => x.videoId === v2.id).reason, 'other');
  const v3 = await upload(m, 'ثالث'); assert.equal((await a.del(`/videos/${v3.id}`)).status, 200);
  assert.ok((await a.get('/admin/mod/log')).body.log.some((x) => x.videoId === v3.id && x.action === 'delete_video'));
  // حذف العضو لمقطعه بنفسه لا يكتب في سجل الإشراف
  const v4 = await upload(m, 'رابع'); assert.equal((await m.del(`/videos/${v4.id}`)).status, 200);
  assert.ok(!(await a.get('/admin/mod/log')).body.log.some((x) => x.videoId === v4.id));
});

test('hide / unhide is reversible, closes open reports, notifies owner, and is logged', async () => {
  const a = await admin(); const m = await user('hid'); const fan = await user('fan');
  const v = await upload(m, 'مقطع للإخفاء');
  await fan.post('/reports', { type: 'video', id: v.id, reason: REPORT_REASON });
  assert.equal((await a.post(`/admin/videos/${v.id}/hide`, { hidden: true, reason: 'violence' })).status, 200);
  assert.equal((await fan.get(`/videos/${v.id}`)).body, null);
  assert.equal((await fetch(`${BASE.replace(/\/api$/, '')}/video/${v.id}`)).status, 404);
  assert.equal((await db.query("select status from reports where video_id = $1", [v.id])).rows[0].status, 'actioned');
  assert.ok((await a.get(`/admin/users/${m.me.id}`)).body.videos.find((x) => x.id === v.id).hidden);
  assert.equal((await a.post(`/admin/videos/${v.id}/hide`, { hidden: false })).status, 200);
  assert.equal((await fan.get(`/videos/${v.id}`)).body?.id, v.id);
  const notes = (await m.get('/notifications')).body.notifications.map((x) => x.text);
  assert.ok(notes.some((x) => x.includes('أخفت') && x.includes('عنف'))); assert.ok(notes.some((x) => x.includes('أعادت')));
  const acts = (await a.get('/admin/mod/log')).body.log.filter((x) => x.videoId === v.id).map((x) => x.action);
  assert.deepEqual(acts.sort(), ['hide_video', 'unhide_video']);
});

test('ban / unban: kills sessions, cannot ban admins, logged', async () => {
  const a = await admin(); const m = await user('ban');
  assert.equal((await m.get('/auth/me')).body?.user?.id, m.me.id);
  assert.equal((await a.post(`/admin/users/${m.me.id}/ban`, { banned: true, reason: 'spam' })).status, 200);
  assert.ok(!(await m.get('/auth/me')).body?.user, 'session revoked');
  assert.equal((await a.get(`/admin/users/${m.me.id}`)).body.user.banned, true);
  assert.equal((await a.post(`/admin/users/${a.me.id}/ban`, { banned: true })).status, 400);
  assert.equal((await a.post(`/admin/users/${m.me.id}/ban`, { banned: false })).status, 200);
  assert.equal((await a.get(`/admin/users/${m.me.id}`)).body.user.banned, false);
  const acts = (await a.get(`/admin/users/${m.me.id}`)).body.log.map((x) => x.action);
  assert.ok(acts.includes('ban_user') && acts.includes('unban_user'));
});
