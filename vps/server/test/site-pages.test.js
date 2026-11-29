// © 2026 وطن النهار — الصفحات العامة المرسومة على الخادم (AdSense/SEO): من نحن، المساعدة، الإرشادات، الأدلة، اتصل بنا، المقاطع والملفات العامة، خريطة الموقع
// ⚠️ يمسح قاعدة الاختبار بالكامل (اسمها يجب أن ينتهي بـ _test)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import pg from 'pg';

const DB = process.env.TEST_DATABASE_URL;
if (!DB || !/_test(\?|$)/.test(DB)) throw new Error('Set TEST_DATABASE_URL to a database whose name ends with _test');
const PORT = 39000 + crypto.randomInt(0, 900);
const ROOT = `http://127.0.0.1:${PORT}`;
const ADMIN = { email: `admin-${crypto.randomUUID()}@test.local`, password: crypto.randomBytes(18).toString('base64url') };
const here = path.dirname(new URL(import.meta.url).pathname);
let srv, db; const upl = fs.mkdtempSync(path.join(os.tmpdir(), 'ck-test-')); const outbox = fs.mkdtempSync(path.join(os.tmpdir(), 'ck-outbox-'));
const ids = {};

before(async () => {
  const cl = new pg.Client({ connectionString: DB }); await cl.connect();
  await cl.query('drop schema public cascade; create schema public;'); await cl.end();
  srv = spawn(process.execPath, ['src/index.js'], { cwd: path.join(here, '..'), env: { ...process.env, PORT: String(PORT), DATABASE_URL: DB, JWT_SECRET: crypto.randomBytes(32).toString('hex'), UPLOAD_DIR: upl, ADMIN_EMAIL: ADMIN.email, ADMIN_PASSWORD: ADMIN.password, RATE_AUTH_MAX: '500', RATE_API_MAX: '5000', MAIL_FROM: 'no-reply@clipkat.live', MAIL_OUTBOX_DIR: outbox, ADMIN_ALERT_EMAIL: 'owner-alerts@example.com', PUBLIC_URL: 'https://clipkat.live', DKIM_KEY_FILE: '/nonexistent', TRANSCODE: '0' }, stdio: ['ignore', 'pipe', 'pipe'] });
  srv.stderr.on('data', (d) => process.stderr.write(d));
  await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('server start timeout')), 30000); srv.stdout.on('data', (d) => { if (String(d).includes('listening')) { clearTimeout(t); ok(); } }); srv.on('exit', (c) => no(new Error('server exited ' + c))); });
  db = new pg.Client({ connectionString: DB }); await db.connect();
  const mk = async (u, extra = '') => (await db.query(`insert into profiles (email, password_hash, username, name, bio${extra ? ', ' + extra : ''}) values ($1,'x',$2,$3,$4${extra ? ', true' : ''}) returning id`, [`${u}@test.local`, u, u.toUpperCase(), 'نبذة <b>تجريبية</b>'])).rows[0].id;
  ids.pub = await mk('creator1'); ids.priv = await mk('secret1', 'is_private'); ids.ban = await mk('banned1', 'is_banned'); ids.empty = await mk('nobody1');
  const vid = async (uid, caption, extra = {}) => (await db.query(`insert into videos (user_id, video_path, video_url, poster_url, caption, status, media_status, is_hidden) values ($1,'v.mp4','/x.mp4','/uploads/images/p.jpg',$2,$3,$4,$5) returning id`, [uid, caption, extra.status || 'published', extra.media || 'ready', !!extra.hidden])).rows[0].id;
  ids.v1 = await vid(ids.pub, 'تجربة صنع <كعكة> بالشوكولاتة');
  ids.v2 = await vid(ids.pub, '');
  ids.vHidden = await vid(ids.pub, 'مخفي', { hidden: true });
  ids.vDraft = await vid(ids.pub, 'مسودة', { status: 'draft' });
  ids.vPriv = await vid(ids.priv, 'خاص');
  ids.vBan = await vid(ids.ban, 'محظور');
});
after(async () => { await db?.end(); srv?.kill('SIGTERM'); fs.rmSync(upl, { recursive: true, force: true }); fs.rmSync(outbox, { recursive: true, force: true }); });

const get = async (p, opt) => { const r = await fetch(ROOT + p, { redirect: 'manual', ...opt }); return { status: r.status, text: await r.text(), headers: r.headers }; };
const words = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /[\u0600-\u06FFA-Za-z]/.test(w)).length;

test('static content pages render server-side with nav, footer links, AdSense head script and real text', async () => {
  const { GUIDES } = await import('../src/site/guides.js');
  for (const p of ['/about', '/help', '/guidelines', '/guides', '/contact', ...GUIDES.map((g) => `/guides/${g.slug}`)]) {
    const r = await get(p); assert.equal(r.status, 200, p);
    assert.match(r.headers.get('content-type'), /text\/html/);
    assert.match(r.text, /<html lang="ar" dir="rtl">/);
    assert.match(r.text, /adsbygoogle\.js\?client=ca-pub-7131956921965231/);
    for (const l of ['/about', '/guides', '/help', '/guidelines', '/contact', '/privacy', '/terms']) assert.ok(r.text.includes(`href="${l}"`), `${p} links ${l}`);
    assert.ok(!/noindex/.test(r.text), `${p} indexable`);
    assert.match(r.text, new RegExp(`<link rel="canonical" href="https://clipkat.live${p.replace(/\//g, '\\/')}">`));
    assert.ok(!r.text.includes('gmail.com'), 'no private email');
    assert.ok(words(r.text) > (p === "/contact" ? 100 : 150), `${p} has text (${words(r.text)})`);
  }
  for (const g of GUIDES) { const r = await get(`/guides/${g.slug}`); assert.ok(words(r.text) >= 600, `${g.slug} ≥600 words`); assert.match(r.text, /"@type":"Article"/); }
  assert.match((await get('/help')).text, /"@type":"FAQPage"/);
  assert.equal((await get('/guides/nope')).status, 404);
});

test('privacy/terms: AdSense disclosures, no private email, site nav', async () => {
  const p = (await get('/privacy')).text, t = (await get('/terms')).text;
  for (const s of ['DoubleClick', 'adssettings.google.com', 'aboutads.info/choices', 'policies.google.com/technologies/ads', 'third-party vendors', 'support@clipkat.live', 'href="/contact"']) assert.ok(p.includes(s), s);
  for (const s of ['href="/guidelines"', '13', 'support@clipkat.live']) assert.ok(t.includes(s), s);
  assert.ok(!p.includes('gmail') && !t.includes('gmail'));
  const home = (await get('/')).text;
  assert.match(home, /<main id="view"[^>]*>\s*<article class="landing"/); assert.ok(home.includes('href="/guides"') && home.includes('href="/about"'));
});

test('public video & profile pages respect visibility; noindex rules; escaping', async () => {
  const v = await get(`/video/${ids.v1}`); assert.equal(v.status, 200);
  assert.ok(v.text.includes('تجربة صنع &lt;كعكة&gt;')); assert.ok(!v.text.includes('<كعكة>'));
  assert.match(v.text, /"@type":"VideoObject"/); assert.ok(v.text.includes(`/#/watch/${ids.v1}`)); assert.ok(!/noindex/.test(v.text));
  assert.match((await get(`/video/${ids.v2}`)).text, /noindex/);   // بلا وصف
  for (const id of [ids.vHidden, ids.vDraft, ids.vPriv, ids.vBan, crypto.randomUUID(), 'not-a-uuid']) assert.equal((await get(`/video/${id}`)).status, 404, String(id));
  const u = await get('/u/creator1'); assert.equal(u.status, 200);
  assert.ok(u.text.includes(`/video/${ids.v1}`) && !u.text.includes(`/video/${ids.vHidden}`) && !u.text.includes(`/video/${ids.vDraft}`));
  assert.ok(u.text.includes('&lt;b&gt;تجريبية'));
  assert.match((await get('/u/nobody1')).text, /noindex/);
  for (const n of ['secret1', 'banned1', 'ghost99', 'bad!!']) assert.equal((await get(`/u/${n}`)).status, 404, n);
});

test('sitemap lists static pages, guides, captioned public videos and profiles with videos only', async () => {
  const r = await get('/sitemap.xml'); assert.equal(r.status, 200); assert.match(r.headers.get('content-type'), /xml/);
  for (const p of ['/', '/about', '/help', '/guidelines', '/guides', '/contact', '/privacy', '/terms', '/guides/short-video-tips', '/u/creator1', `/video/${ids.v1}`]) assert.ok(r.text.includes(`<loc>https://clipkat.live${p}</loc>`), p);
  for (const bad of [`/video/${ids.v2}`, `/video/${ids.vHidden}`, `/video/${ids.vPriv}`, `/video/${ids.vBan}`, '/u/secret1', '/u/banned1', '/u/nobody1']) assert.ok(!r.text.includes(bad), bad);
  const robots = (await get('/robots.txt')).text; assert.match(robots, /Sitemap: https:\/\/clipkat\.live\/sitemap\.xml/); assert.ok(!/Disallow:\s*\/\s*$/m.test(robots));
  assert.equal((await get('/ads.txt')).status, 200);
});

test('contact form: validation, honeypot, stores message, notifies admin, PRG', async () => {
  const post = (fields, headers = {}) => fetch(ROOT + '/contact', { method: 'POST', redirect: 'manual', headers: { 'content-type': 'application/x-www-form-urlencoded', ...headers }, body: new URLSearchParams(fields) });
  const ok = { name: 'سارة', email: 'sara@example.com', topic: 'privacy', message: 'أرغب في معرفة طريقة حذف بياناتي من الموقع.', t: String(Date.now() - 10000) };
  let r = await post({ ...ok, email: 'bad' }); assert.equal(r.status, 303); assert.match(r.headers.get('location'), /e=bad/);
  r = await post({ ...ok, website: 'http://spam' }); assert.equal(r.status, 303); assert.match(r.headers.get('location'), /sent=1/);
  r = await post({ ...ok, t: String(Date.now()) }); assert.match(r.headers.get('location'), /sent=1/);   // سريع جداً = روبوت
  assert.equal((await db.query('select count(*)::int as n from contact_messages')).rows[0].n, 0);
  r = await post(ok, { origin: 'https://evil.example' }); assert.equal(r.status, 403);
  r = await post(ok, { origin: 'https://clipkat.live' }); assert.equal(r.status, 303); assert.equal(r.headers.get('location'), '/contact?sent=1');
  const rows = (await db.query('select * from contact_messages')).rows; assert.equal(rows.length, 1); assert.equal(rows[0].topic, 'privacy'); assert.equal(rows[0].email, 'sara@example.com');
  await new Promise((ok2) => setTimeout(ok2, 600));
  const n = (await db.query("select text from notifications n join profiles p on p.id = n.user_id where p.is_admin and n.text like 'رسالة تواصل%'")).rows; assert.equal(n.length, 1);
  const mails = fs.readdirSync(outbox).map((f) => JSON.parse(fs.readFileSync(path.join(outbox, f), 'utf8')));
  assert.ok(mails.some((m) => JSON.stringify(m).includes('owner-alerts@example.com') && JSON.stringify(m).includes('sara@example.com')));
  assert.match((await get('/contact?sent=1')).text, /وصلتنا رسالتك/);
});

test('canonical URLs: duplicate paths 301 to one URL, real 404s, self-canonical + Link header, noindex pages carry no canonical', async () => {
  const redirects = { '/index.html': '/', '/privacy.html': '/privacy', '/terms.html': '/terms', '/about/': '/about', '/guides/': '/guides', '/u/Creator1': '/u/creator1', '/privacy.html?x=1': '/privacy?x=1' };
  for (const [from, to] of Object.entries(redirects)) { const r = await get(from); assert.equal(r.status, 301, from); assert.equal(r.headers.get('location'), to, from); }
  for (const p of ['/nope', '/watch/abc', '/feed']) { const r = await get(p); assert.equal(r.status, 404, p); assert.match(r.text, /noindex/); assert.ok(!r.text.includes('rel="canonical"')); }
  for (const p of ['/', '/privacy', '/terms', '/about', '/guides/open-a-store', `/video/${ids.v1}`, '/u/creator1']) {
    const r = await get(p); assert.equal(r.status, 200, p);
    assert.equal(r.headers.get('link'), `<https://clipkat.live${p}>; rel="canonical"`, p);
    assert.equal((r.text.match(/rel="canonical"/g) || []).length, 1, p);
  }
  const q = await get('/about?utm_source=x'); assert.ok(q.text.includes('<link rel="canonical" href="https://clipkat.live/about">'));
  assert.ok(!(await get(`/video/${ids.v2}`)).text.includes('rel="canonical"'));
  // كل رابط في خريطة الموقع يعيد 200 بلا تحويل وبلا noindex وله رابط أساسي مطابق
  const locs = [...(await get('/sitemap.xml')).text.matchAll(/<loc>https:\/\/clipkat\.live([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length >= 16);
  for (const l of locs) { const r = await get(l); assert.equal(r.status, 200, l); assert.ok(!/noindex/.test(r.text), l); assert.ok(r.text.includes(`<link rel="canonical" href="https://clipkat.live${l}">`), l); }
});
