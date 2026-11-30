const router = require('express').Router();
const axios = require('axios');
const https = require('https');
const _ = require('lodash');
const serialize = require('node-serialize');
const yaml = require('js-yaml');
const xml2js = require('xml2js');
const { md5 } = require('../db');
const { deepMerge } = require('../utils/merge');

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

router.get('/fetch', async (req, res, next) => {
  try {
    const r = await axios.get(req.query.url, {
      httpsAgent: new https.Agent({ rejectUnauthorized: false })
    });
    res.send(r.data);
  } catch (e) { next(e); }
});

router.get('/redirect', (req, res) => res.redirect(req.query.to));

router.get('/greet', (req, res) => res.send(`<h1>Hello ${req.query.name}</h1>`));

router.get('/greet-safe', (req, res) =>
  res.send(`<h1>Hello ${escapeHtml(String(req.query.name || ''))}</h1>`));

router.post('/calc', (req, res) => res.json({ result: eval(req.body.expr) }));

router.post('/import', (req, res) => res.json(serialize.unserialize(req.body.data)));

router.post('/config/yaml', (req, res) => res.json(yaml.load(req.body.yaml)));

router.post('/xml', (req, res, next) =>
  xml2js.parseString(req.body.xml, (e, r) => (e ? next(e) : res.json(r))));

router.get('/template', (req, res) => {
  const tpl = req.query.tpl;
  // Fail closed: only accept a bounded plain string
  if (typeof tpl !== 'string' || tpl.length === 0 || tpl.length > 500) {
    return res.status(400).json({ error: 'Invalid template' });
  }
  // Reject any code-execution / interpolation delimiters (lodash <% %>, ES ${ }, backticks)
  if (/<%|%>|\$\{|`/.test(tpl)) {
    return res.status(400).json({ error: 'Invalid template' });
  }
  // The user input is never compiled as code: only a fixed allow-list of placeholders is substituted
  const data = { user: 'guest' };
  const rendered = tpl.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, key) =>
    Object.prototype.hasOwnProperty.call(data, key) ? String(data[key]) : '');
  res.set('X-Content-Type-Options', 'nosniff');
  return res.type('text/plain').send(escapeHtml(rendered));
});

router.get('/profile', (req, res) => res.render('profile', { ...req.query }));

router.post('/settings', (req, res) => res.json(deepMerge({}, req.body)));

router.get('/validate-email', (req, res) =>
  res.json({ ok: /^([a-zA-Z0-9]+)*@example\.com$/.test(String(req.query.email || '')) }));

router.get('/validate-code', (req, res) => {
  const code = String(req.query.code || '');
  if (code.length > 20) return res.status(400).end();
  res.json({ ok: /^(a+)+$/.test(code) });
});

router.get('/etag', (req, res) => res.json({ etag: md5(JSON.stringify(req.query)) }));

router.get('/shuffle', (req, res) =>
  res.json([1, 2, 3, 4, 5].sort(() => Math.random() - 0.5)));

module.exports = router;
