// © 2026 وطن النهار — صفحات عامة تُرسم على الخادم (HTML كامل بدون جافاسكربت) لمحركات البحث والزوار:
// من نحن، المساعدة، إرشادات المجتمع، اتصل بنا (نموذج)، أدلة الصنّاع، صفحات المقاطع والملفات العامة، وخريطة الموقع الديناميكية.
import express from 'express';
import rateLimit from 'express-rate-limit';
import crypto from 'node:crypto';
import { q } from '../db.js';
import { GUIDES, guideBySlug } from './guides.js';
import { ABOUT, HELP, GUIDELINES } from './static-content.js';
import { alertEmailTo } from '../admin-alert.js';
import { sendMail, maskEmail } from '../mailer.js';

export const SITE = 'https://clipkat.live';
export const SUPPORT_EMAIL = 'support@clipkat.live';
const ADS_CLIENT = 'ca-pub-7131956921965231';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const USERNAME = /^[a-z0-9._]{2,24}$/;

export const NAV = [['/', 'الرئيسية'], ['/about', 'من نحن'], ['/guides', 'أدلة الصنّاع'], ['/help', 'المساعدة'], ['/contact', 'اتصل بنا']];
export const FOOT = [['/about', 'من نحن'], ['/guides', 'أدلة الصنّاع'], ['/help', 'المساعدة'], ['/guidelines', 'إرشادات المجتمع'], ['/contact', 'اتصل بنا'], ['/privacy', 'سياسة الخصوصية'], ['/terms', 'شروط الاستخدام']];

export function layout({ title, description, path, body, jsonld = null, noindex = false, image = `${SITE}/assets/og.png`, type = 'website' }) {
  const url = SITE + path;
  const nav = NAV.map(([h, l]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const foot = FOOT.map(([h, l]) => `<a href="${h}">${l}</a>`).join('<span aria-hidden="true"> · </span>');
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0b1020">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${esc(url)}">`}
<meta property="og:type" content="${type}">
<meta property="og:locale" content="ar_AR">
<meta property="og:site_name" content="كليب كات">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/Cairo-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/legal.css?v=20261130">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CLIENT}" crossorigin="anonymous"></script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<div class="wrap">
  <header class="top">
    <a class="brand" href="/"><img src="/assets/logo.svg" alt="" width="36" height="36">كليب كات</a>
    <nav class="links" aria-label="التنقل الرئيسي">${nav}</nav>
  </header>
  <main>
${body}
  </main>
  <footer class="site-foot">
    <nav aria-label="روابط الموقع">${foot}</nav>
    <p>كليب كات — مقاطع قصيرة ومتاجر للصنّاع من كل العالم · <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>
    <p>جميع الحقوق محفوظة © 2026 وطن النهار</p>
  </footer>
</div>
</body>
</html>`;
}

const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) });
const fmtDate = (d) => new Date(d).toLocaleDateString('ar-KW-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' });
const imgUrl = (u) => (typeof u === 'string' && u.startsWith('/uploads/') ? u : null);
const send = (res, html, status = 200) => {
  const canon = status === 200 && /<link rel="canonical" href="([^"]+)">/.exec(html)?.[1];
  if (canon) res.set('Link', `<${canon.replace(/&amp;/g, '&')}>; rel="canonical"`);
  return res.status(status).set('Cache-Control', res.get('Cache-Control') || 'public, max-age=300').type('html').send(html);
};

function guideCards(list) {
  return `<div class="cards">${list.map((g) => `<a class="gcard" href="/guides/${g.slug}"><h3>${esc(g.title)}</h3><p>${esc(g.description)}</p><span class="meta">قراءة ${g.minutes} دقائق</span></a>`).join('')}</div>`;
}

export function notFoundPage(path = '/') {
  return layout({ title: 'الصفحة غير موجودة — كليب كات', description: 'الصفحة المطلوبة غير موجودة على كليب كات.', path, noindex: true,
    body: `<article class="card"><h1>الصفحة غير موجودة</h1><p>ربما حُذف المحتوى أو أصبح خاصاً. يمكنك العودة إلى <a href="/">الصفحة الرئيسية</a> أو تصفّح <a href="/guides">أدلة الصنّاع</a>.</p></article>` });
}

// ---------- مقاطع عامة ----------
const PUBLIC_VIDEO = `not v.is_hidden and v.status = 'published' and v.media_status <> 'processing' and not p.is_banned and not p.is_private`;
export async function publicVideos(limit = 500) {
  return (await q(`select v.id, v.caption, v.poster_url, v.created_at, p.username from videos v join profiles p on p.id = v.user_id where ${PUBLIC_VIDEO} order by v.created_at desc limit $1`, [limit])).rows;
}
const videoTitle = (v) => (v.caption && v.caption.trim() ? v.caption.trim().slice(0, 90) : `مقطع من @${v.username}`);

export function buildSitePages() {
  const r = express.Router();
  const page = (path, data) => r.get(path, (_req, res) => send(res, layout({ path, ...data })));

  page('/about', { title: ABOUT.title, description: ABOUT.description, jsonld: { '@context': 'https://schema.org', '@type': 'AboutPage', name: ABOUT.h1, url: SITE + '/about', inLanguage: 'ar', publisher: { '@type': 'Organization', name: 'كليب كات', url: SITE, logo: SITE + '/assets/logo.svg', email: SUPPORT_EMAIL } },
    body: `<article class="card"><h1>${ABOUT.h1}</h1>${ABOUT.body}</article>` });

  page('/guidelines', { title: GUIDELINES.title, description: GUIDELINES.description,
    body: `<article class="card"><h1>${GUIDELINES.h1}</h1><p class="updated">آخر تحديث: 29 نوفمبر 2026</p>${GUIDELINES.body}</article>` });

  const faq = HELP.sections.flatMap(([, qs]) => qs);
  page('/help', { title: HELP.title, description: HELP.description,
    jsonld: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([qq, a]) => ({ '@type': 'Question', name: qq, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    body: `<article class="card"><h1>${HELP.h1}</h1><p class="lead">إجابات سريعة عن أكثر الأسئلة شيوعاً. لم تجد ما تبحث عنه؟ <a href="/contact">راسلنا</a>، وللتعمق اقرأ <a href="/guides">أدلة الصنّاع</a>.</p>
${HELP.sections.map(([h, qs]) => `<h2>${esc(h)}</h2>${qs.map(([qq, a]) => `<details><summary>${esc(qq)}</summary><p>${esc(a)}</p></details>`).join('')}`).join('\n')}</article>` });

  page('/guides', { title: 'أدلة الصنّاع — كليب كات', description: 'مقالات عملية بالعربية لصنّاع المحتوى وأصحاب المتاجر: صناعة المقاطع القصيرة، التصوير بالجوال، أدوات الاستوديو، بناء الجمهور، فتح متجر، والأمان.',
    jsonld: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'أدلة الصنّاع', url: SITE + '/guides', hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.title, url: `${SITE}/guides/${g.slug}` })) },
    body: `<article class="card"><h1>أدلة الصنّاع</h1><p class="lead">كل ما تحتاجه لتبدأ وتتطور على كليب كات، من أول مقطع إلى أول طلب في متجرك. مقالات أصلية يكتبها فريق كليب كات وتُحدَّث باستمرار.</p>${guideCards(GUIDES)}</article>` });

  r.get('/guides/:slug', (req, res) => {
    const g = guideBySlug(req.params.slug);
    if (!g) return send(res, notFoundPage(req.path), 404);
    const path = `/guides/${g.slug}`;
    const others = GUIDES.filter((x) => x !== g).slice(0, 3);
    send(res, layout({ title: `${g.title} — كليب كات`, description: g.description, path, type: 'article',
      jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, inLanguage: 'ar', datePublished: g.updated, dateModified: g.updated, mainEntityOfPage: SITE + path, image: SITE + '/assets/og.png', author: { '@type': 'Organization', name: 'فريق كليب كات', url: SITE + '/about' }, publisher: { '@type': 'Organization', name: 'كليب كات', logo: { '@type': 'ImageObject', url: SITE + '/assets/logo.svg' } } }, crumbs([['الرئيسية', '/'], ['أدلة الصنّاع', '/guides'], [g.title, path]])],
      body: `<nav class="crumbs" aria-label="مسار التنقل"><a href="/">الرئيسية</a> › <a href="/guides">أدلة الصنّاع</a></nav>
<article class="card article"><h1>${esc(g.title)}</h1><p class="updated">فريق كليب كات · ${fmtDate(g.updated)} · قراءة ${g.minutes} دقائق</p>${g.body}</article>
<section class="card"><h2>أدلة أخرى</h2>${guideCards(others)}<p><a class="btn" href="/#/upload">ابدأ أول مقطع في الاستوديو</a></p></section>` }));
  });

  // ---------- صفحة مقطع عامة ----------
  r.get('/video/:id', async (req, res, next) => {
    try {
      if (!UUID.test(req.params.id)) return send(res, notFoundPage(req.path), 404);
      const v = (await q(`select v.id, v.caption, v.hashtags, v.poster_url, v.created_at, v.sound, v.views_count, p.username, p.name,
        (select count(*) from likes l where l.video_id = v.id)::int as likes, (select count(*) from comments c where c.video_id = v.id)::int as comments
        from videos v join profiles p on p.id = v.user_id where v.id = $1 and ${PUBLIC_VIDEO}`, [req.params.id])).rows[0];
      if (!v) return send(res, notFoundPage(req.path), 404);
      const path = `/video/${v.id}`; const title = videoTitle(v);
      const poster = imgUrl(v.poster_url);
      const more = (await q(`select v.id, v.caption, v.poster_url, p.username from videos v join profiles p on p.id = v.user_id where p.username = $1 and v.id <> $2 and ${PUBLIC_VIDEO} order by v.created_at desc limit 6`, [v.username, v.id])).rows;
      const desc = v.caption?.trim() ? `${v.caption.trim().slice(0, 150)} — مقطع من @${v.username} على كليب كات` : `شاهد مقطع @${v.username} على كليب كات، منصة المقاطع القصيرة والمتاجر.`;
      send(res, layout({ title: `${title} — @${v.username} | كليب كات`, description: desc, path, type: 'video.other', image: poster ? SITE + poster : undefined, noindex: !v.caption?.trim(),
        jsonld: [{ '@context': 'https://schema.org', '@type': 'VideoObject', name: title, description: desc, thumbnailUrl: poster ? [SITE + poster] : [SITE + '/assets/og.png'], uploadDate: new Date(v.created_at).toISOString(), embedUrl: `${SITE}/#/watch/${v.id}`, interactionStatistic: { '@type': 'InteractionCounter', interactionType: { '@type': 'WatchAction' }, userInteractionCount: v.views_count || 0 }, author: { '@type': 'Person', name: v.name || v.username, url: `${SITE}/u/${v.username}` } }, crumbs([['الرئيسية', '/'], ['@' + v.username, '/u/' + v.username], [title, path]])],
        body: `<nav class="crumbs" aria-label="مسار التنقل"><a href="/">الرئيسية</a> › <a href="/u/${esc(v.username)}">@${esc(v.username)}</a></nav>
<article class="card video-page">
  <a class="vposter" href="/#/watch/${v.id}">${poster ? `<img src="${esc(poster)}" alt="${esc(title)}" loading="eager">` : '<span class="noposter">▶</span>'}<span class="play" aria-hidden="true">▶</span></a>
  <div class="vinfo">
    <h1>${esc(title)}</h1>
    <p class="updated">بواسطة <a href="/u/${esc(v.username)}">${esc(v.name || v.username)} (@${esc(v.username)})</a> · ${fmtDate(v.created_at)}</p>
    ${v.caption?.trim() ? `<p>${esc(v.caption)}</p>` : ''}
    ${(v.hashtags || []).length ? `<p class="tags">${v.hashtags.slice(0, 8).map((t) => `<span>#${esc(t)}</span>`).join(' ')}</p>` : ''}
    ${v.sound ? `<p class="muted">♪ ${esc(v.sound)}</p>` : ''}
    <p class="muted">${v.views_count || 0} مشاهدة · ${v.likes} إعجاب · ${v.comments} تعليق</p>
    <p><a class="btn" href="/#/watch/${v.id}">شاهد المقطع على كليب كات</a></p>
  </div>
</article>
${more.length ? `<section class="card"><h2>مقاطع أخرى من @${esc(v.username)}</h2>${vgrid(more)}</section>` : ''}` }));
    } catch (e) { next(e); }
  });

  // ---------- ملف شخصي عام ----------
  r.get('/u/:username', async (req, res, next) => {
    try {
      const un = String(req.params.username).toLowerCase();
      if (!USERNAME.test(un)) return send(res, notFoundPage(req.path), 404);
      const p = (await q('select id, username, name, bio, avatar_url, created_at from profiles where username = $1 and not is_banned and not is_private', [un])).rows[0];
      if (!p) return send(res, notFoundPage(req.path), 404);
      const vids = (await q(`select v.id, v.caption, v.poster_url, p.username from videos v join profiles p on p.id = v.user_id where v.user_id = $1 and ${PUBLIC_VIDEO} order by v.created_at desc limit 60`, [p.id])).rows;
      const path = `/u/${p.username}`; const name = p.name || p.username;
      const desc = p.bio?.trim() ? `${p.bio.trim().slice(0, 150)} — @${p.username} على كليب كات` : `مقاطع ${name} (@${p.username}) على كليب كات: ${vids.length} مقطع.`;
      const av = imgUrl(p.avatar_url);
      send(res, layout({ title: `${name} (@${p.username}) — كليب كات`, description: desc, path, type: 'profile', image: av ? SITE + av : undefined, noindex: !vids.length,
        jsonld: [{ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { '@type': 'Person', name, alternateName: '@' + p.username, description: p.bio || undefined, image: av ? SITE + av : undefined, url: SITE + path } }, crumbs([['الرئيسية', '/'], ['@' + p.username, path]])],
        body: `<article class="card profile-page">
  <div class="phead">${av ? `<img class="avatar" src="${esc(av)}" alt="" width="72" height="72">` : `<span class="avatar ph">${esc(name.slice(0, 1))}</span>`}
  <div><h1>${esc(name)}</h1><p class="muted">@${esc(p.username)} · ${vids.length} مقطع</p></div></div>
  ${p.bio?.trim() ? `<p>${esc(p.bio)}</p>` : ''}
  <p><a class="btn" href="/#/profile/${p.id}">افتح الملف في كليب كات</a></p>
  ${vids.length ? vgrid(vids) : '<p class="muted">لا توجد مقاطع عامة بعد.</p>'}
</article>` }));
    } catch (e) { next(e); }
  });

  // ---------- اتصل بنا ----------
  const contactLimit = rateLimit({ windowMs: 3600000, max: 6, standardHeaders: true, legacyHeaders: false, handler: (_req, res) => res.redirect(303, '/contact?e=limit') });
  r.get('/contact', (req, res) => {
    const st = req.query.sent ? 'sent' : req.query.e ? String(req.query.e) : '';
    const msg = st === 'sent' ? '<p class="ok" role="status">وصلتنا رسالتك، شكراً لتواصلك! سنرد على بريدك في أقرب وقت.</p>'
      : st === 'limit' ? '<p class="err" role="alert">أرسلت رسائل كثيرة خلال وقت قصير. حاول بعد قليل أو راسلنا على البريد.</p>'
      : st ? '<p class="err" role="alert">تأكد من كتابة الاسم والبريد الصحيح ورسالة لا تقل عن 10 أحرف.</p>' : '';
    send(res.set('Cache-Control', 'no-store'), layout({ title: 'اتصل بنا — كليب كات', description: 'تواصل مع فريق كليب كات للاستفسارات والدعم الفني وطلبات الحساب والخصوصية والتعاون، عبر النموذج أو البريد support@clipkat.live.', path: '/contact',
      jsonld: { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'اتصل بنا', url: SITE + '/contact', mainEntity: { '@type': 'Organization', name: 'كليب كات', url: SITE, email: SUPPORT_EMAIL, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: SUPPORT_EMAIL, availableLanguage: ['Arabic', 'English'] } } },
      body: `<article class="card"><h1>اتصل بنا</h1>
<p class="lead">يسعدنا سماعك! راسلنا لأي استفسار عن حسابك، أو مشكلة تقنية، أو طلب يتعلق بالخصوصية وحذف البيانات، أو بلاغ عن محتوى، أو فكرة تعاون. نرد عادة خلال يومي عمل.</p>
<p>البريد: <a class="mail" href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> · قبل المراسلة قد تجد الإجابة في <a href="/help">مركز المساعدة</a>.</p>
${msg}
<form class="contact" method="post" action="/contact">
  <label>الاسم<input name="name" required maxlength="80" autocomplete="name"></label>
  <label>البريد الإلكتروني<input name="email" type="email" required maxlength="120" autocomplete="email" dir="ltr"></label>
  <label>الموضوع<select name="topic"><option value="general">استفسار عام</option><option value="account">الحساب وتسجيل الدخول</option><option value="privacy">الخصوصية وحذف البيانات</option><option value="report">بلاغ عن محتوى</option><option value="stores">المتاجر</option><option value="business">تعاون وأعمال</option></select></label>
  <label>الرسالة<textarea name="message" required minlength="10" maxlength="3000" rows="6"></textarea></label>
  <label class="hp" aria-hidden="true">اترك هذا الحقل فارغاً<input name="website" tabindex="-1" autocomplete="off"></label>
  <input type="hidden" name="t" value="${Date.now()}">
  <button class="btn" type="submit">إرسال</button>
  <p class="muted">باستخدامك النموذج توافق على معالجة بياناتك للرد عليك فقط، وفق <a href="/privacy">سياسة الخصوصية</a>.</p>
</form>
<h2 lang="en" dir="ltr">Contact us</h2>
<p lang="en" dir="ltr">Questions, support, privacy or data-deletion requests, content reports or partnerships: use the form above or email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>. We usually reply within two business days.</p>
</article>` }));
  });
  r.post('/contact', contactLimit, express.urlencoded({ extended: false, limit: '20kb' }), async (req, res, next) => {
    try {
      // نموذج من نفس الموقع فقط
      const origin = req.get('origin');
      if (origin && origin !== SITE && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return res.status(403).type('text').send('forbidden');
      const b = req.body || {};
      const name = String(b.name || '').trim().slice(0, 80), email = String(b.email || '').trim().toLowerCase().slice(0, 120);
      const message = String(b.message || '').trim().slice(0, 3000);
      const topic = ['general', 'account', 'privacy', 'report', 'stores', 'business'].includes(b.topic) ? b.topic : 'general';
      const t = Number(b.t) || 0;
      if (b.website || (t && Date.now() - t < 2500)) return res.redirect(303, '/contact?sent=1');   // روبوت: نتجاهل بهدوء
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) return res.redirect(303, '/contact?e=bad');
      const ipHash = crypto.createHash('sha256').update(String(req.ip || '')).digest('hex').slice(0, 16);
      const row = (await q('insert into contact_messages (name, email, topic, message, ip_hash) values ($1,$2,$3,$4,$5) returning id', [name, email, topic, message, ipHash])).rows[0];
      setImmediate(async () => {
        try { await q("insert into notifications (user_id, type, text) select id, 'system', $1 from profiles where is_admin and not is_banned", [`رسالة تواصل جديدة (${topic}) من ${name.slice(0, 30)}`]); } catch (e) { console.warn('[contact] notify failed:', e.message); }
        const to = alertEmailTo(); if (!to || !allowMail()) return;
        try {
          await sendMail({ to, replyTo: email, subject: `كليب كات — رسالة تواصل: ${topic}`, text: `من: ${name} <${email}>\nالموضوع: ${topic}\n\n${message}\n\n— رسالة رقم ${row.id}` });
          console.log(`[contact] message ${row.id} emailed to ${maskEmail(to)}`);
        } catch (e) { console.warn('[contact] email failed:', String(e.message || e).slice(0, 160)); }
      });
      res.redirect(303, '/contact?sent=1');
    } catch (e) { next(e); }
  });

  // ---------- خريطة الموقع ----------
  r.get('/sitemap.xml', async (_req, res, next) => {
    try {
      const fixed = [['/', '1.0', 'daily'], ['/about', '0.8', 'monthly'], ['/guides', '0.8', 'weekly'], ['/help', '0.7', 'monthly'], ['/guidelines', '0.6', 'monthly'], ['/contact', '0.5', 'yearly'], ['/privacy', '0.4', 'yearly'], ['/terms', '0.4', 'yearly']];
      const vids = (await publicVideos(1000)).filter((v) => v.caption && v.caption.trim());
      const users = (await q(`select p.username, max(v.created_at) as last from profiles p join videos v on v.user_id = p.id where ${PUBLIC_VIDEO} group by p.username order by last desc limit 1000`)).rows;
      const u = (loc, pri, freq, mod) => `  <url><loc>${esc(SITE + loc)}</loc>${mod ? `<lastmod>${new Date(mod).toISOString().slice(0, 10)}</lastmod>` : ''}${freq ? `<changefreq>${freq}</changefreq>` : ''}<priority>${pri}</priority></url>`;
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[
        ...fixed.map(([l, p, f]) => u(l, p, f)),
        ...GUIDES.map((g) => u(`/guides/${g.slug}`, '0.7', 'monthly', g.updated)),
        ...users.map((x) => u(`/u/${x.username}`, '0.5', 'weekly', x.last)),
        ...vids.map((v) => u(`/video/${v.id}`, '0.5', 'monthly', v.created_at))
      ].join('\n')}\n</urlset>\n`;
      res.set('Cache-Control', 'public, max-age=900').type('application/xml').send(xml);
    } catch (e) { next(e); }
  });

  return r;
}

function vgrid(list) {
  return `<div class="vgrid">${list.map((v) => { const t = videoTitle(v); const p = imgUrl(v.poster_url); return `<a href="/video/${v.id}" title="${esc(t)}">${p ? `<img src="${esc(p)}" alt="${esc(t)}" loading="lazy">` : '<span class="noposter">▶</span>'}<span class="cap">${esc(t)}</span></a>`; }).join('')}</div>`;
}

let mailWindow = 0, mailCount = 0;
function allowMail() { const now = Date.now(); if (now - mailWindow > 3600000) { mailWindow = now; mailCount = 0; } return ++mailCount <= 20; }
