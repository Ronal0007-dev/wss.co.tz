'use strict';

const path = require('path');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');

const config = require('./config');
const locales = require('./locales');
const auth = require('./lib/auth');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';
const HTTPS_HOST = process.env.HTTPS_HOST || 'wss.co.tz';

// Behind nginx / a hosting proxy, set TRUST_PROXY=1 so secure cookies and IPs work.
if (isProd || process.env.TRUST_PROXY) app.set('trust proxy', 1);
app.disable('x-powered-by');
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

/* ---------- security headers ---------- */
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "base-uri 'self'"
    ].join('; ')
  );
  next();
});

app.use((req, res, next) => {
  if (!isProd) return next();
  if (!req.secure) {
    return res.redirect(308, `https://${HTTPS_HOST}${req.originalUrl}`);
  }
  res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  next();
});

app.use(express.static(path.join(__dirname, 'public'), { maxAge: isProd ? '7d' : 0 }));
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));

app.use(
  session({
    name: 'sid',
    secret: auth.sessionSecret(),
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', secure: 'auto', maxAge: 1000 * 60 * 60 * 4 }
  })
);

/* ---------- helpers ---------- */
function getLang(req) {
  const m = /(?:^|;\s*)lang=(en|sw)(?:;|$)/.exec(req.headers.cookie || '');
  return m ? m[1] : 'en';
}

// In-memory rate limiter (per IP). Fine for one server process.
function limiter({ windowMs, max }) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  }, windowMs).unref();
  return (req, res, next) => {
    const key = req.ip;
    const now = Date.now();
    let rec = hits.get(key);
    if (!rec || rec.reset < now) rec = { count: 0, reset: now + windowMs };
    rec.count += 1;
    hits.set(key, rec);
    if (rec.count > max) {
      res.setHeader('Retry-After', Math.ceil((rec.reset - now) / 1000));
      return res.status(429).format({
        json: () => res.json({ ok: false, error: 'rate' }),
        default: () => res.send('Too many requests. Try again later.')
      });
    }
    next();
  };
}

function csrfToken(req) {
  if (!req.session.csrf) req.session.csrf = crypto.randomBytes(24).toString('hex');
  return req.session.csrf;
}

function checkCsrf(req, res, next) {
  const sent = req.body && req.body._csrf;
  const have = req.session && req.session.csrf;
  if (!sent || !have || !auth.safeEqual(sent, have)) return res.status(403).send('Invalid form token. Go back and try again.');
  next();
}

function requireAdmin(req, res, next) {
  if (req.session && req.session.admin) return next();
  res.redirect('/admin/login');
}

const dateFmt = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Africa/Dar_es_Salaam'
});
const monthFmt = new Intl.DateTimeFormat('en-GB', {
  month: 'numeric',
  timeZone: 'Africa/Dar_es_Salaam'
});

/* ---------- public site ---------- */
app.get('/', (req, res) => {
  const lang = getLang(req);
  const dict = locales[lang];
  const safeJson = JSON.stringify(locales).replace(/</g, '\\u003c');

  res.render('index', {
    lang,
    config,
    t: (key) => dict[key] || locales.en[key] || key,
    i18nJson: safeJson,
    christmasSeason: monthFmt.format(new Date()) === '12',
    year: new Date().getFullYear()
  });
});

const contactLimit = limiter({ windowMs: 15 * 60 * 1000, max: 5 });

const SERVICE_KEYS = [...config.services, 'other'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanText(value, maxLength, multiline = false) {
  let text = String(value == null ? '' : value).normalize('NFC');
  if (multiline) text = text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '');
  else text = text.replace(/[\u0000-\u001f\u007f]/g, '');
  return text.trim().slice(0, maxLength + 1);
}

app.post('/api/contact', contactLimit, (req, res) => {
  // Same-origin only.
  const origin = req.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) return res.status(403).json({ ok: false });
    } catch {
      return res.status(403).json({ ok: false });
    }
  }

  const body = req.body || {};

  // Honeypot: real people never fill this hidden field. Pretend success for bots.
  if (body.website) return res.json({ ok: true });

  const data = {
    name: cleanText(body.name, 100),
    email: cleanText(body.email, 160),
    phone: cleanText(body.phone, 40),
    service: cleanText(body.service, 30),
    message: cleanText(body.message, 2000, true)
  };

  const errors = {};
  if (!data.name) errors.name = 'required';
  else if (data.name.length > 100) errors.name = 'long';
  if (!data.email) errors.email = 'required';
  else if (!EMAIL_RE.test(data.email) || data.email.length > 160) errors.email = 'email';
  if (data.phone.length > 40) errors.phone = 'long';
  if (!data.message) errors.message = 'required';
  else if (data.message.length > 2000) errors.message = 'long';
  if (data.service && !SERVICE_KEYS.includes(data.service)) data.service = 'other';

  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });

  store.add({ ...data, lang: getLang(req) });
  res.json({ ok: true });
});

/* ---------- admin ---------- */
const loginLimit = limiter({ windowMs: 15 * 60 * 1000, max: 10 });

app.get('/admin/login', (req, res) => {
  if (req.session.admin) return res.redirect('/admin');
  res.render('admin-login', {
    config,
    csrf: csrfToken(req),
    error: null,
    needsSetup: !auth.hasAdmin()
  });
});

app.post('/admin/login', loginLimit, checkCsrf, (req, res) => {
  const { username = '', password = '' } = req.body || {};
  if (auth.hasAdmin() && auth.verify(username, password)) {
    // New session id on login to prevent fixation.
    return req.session.regenerate((err) => {
      if (err) return res.status(500).send('Session error');
      req.session.admin = true;
      csrfToken(req);
      res.redirect('/admin');
    });
  }
  res.status(401).render('admin-login', {
    config,
    csrf: csrfToken(req),
    error: 'Wrong username or password.',
    needsSetup: !auth.hasAdmin()
  });
});

app.post('/admin/logout', requireAdmin, checkCsrf, (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('sid');
    res.redirect('/admin/login');
  });
});

app.get('/admin', requireAdmin, (req, res) => {
  const filter = req.query.f === 'unread' ? 'unread' : 'all';
  const q = cleanText(req.query.q, 100);
  const messages = store.list({ filter, q }).map((m) => ({
    ...m,
    when: dateFmt.format(new Date(m.createdAt)),
    waDigits: String(m.phone || '').replace(/\D/g, '')
  }));
  res.set('Cache-Control', 'no-store');
  res.render('admin', { config, csrf: csrfToken(req), messages, counts: store.counts(), filter, q });
});

function adminAction(fn) {
  return [
    requireAdmin,
    checkCsrf,
    (req, res) => {
      fn(req.params.id);
      const back = req.body.back && req.body.back.startsWith('/admin') ? req.body.back : '/admin';
      res.redirect(back);
    }
  ];
}

app.post('/admin/messages/:id/read', ...adminAction((id) => store.setRead(id, true)));
app.post('/admin/messages/:id/unread', ...adminAction((id) => store.setRead(id, false)));
app.post('/admin/messages/:id/delete', ...adminAction((id) => store.remove(id)));

app.get('/admin/export.csv', requireAdmin, (req, res) => {
  const esc = (v) => {
    let s = String(v == null ? '' : v);
    // Neutralise spreadsheet formula injection.
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const rows = [['Date', 'Name', 'Email', 'Phone', 'Service', 'Message', 'Read']];
  store.readAll().forEach((m) => rows.push([m.createdAt, m.name, m.email, m.phone, m.service, m.message, m.read ? 'yes' : 'no']));
  res.set({
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': 'attachment; filename="messages.csv"',
    'Cache-Control': 'no-store'
  });
  res.send('﻿' + rows.map((r) => r.map(esc).join(',')).join('\r\n'));
});

/* ---------- fallbacks ---------- */
app.use((req, res) => res.status(404).render('404', { config, lang: getLang(req) }));

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render('error', { config, status: 500 }, (renderErr, html) => {
    if (renderErr) {
      console.error(renderErr);
      return res.status(500).type('text').send('Something went wrong.');
    }
    res.send(html);
  });
});

app.listen(PORT, () => {
  console.log(`Site listening on port ${PORT}${isProd ? ' (HTTPS required)' : ''}`);
  if (!auth.hasAdmin()) console.log('No admin account yet. Run: npm run create-admin');
});
