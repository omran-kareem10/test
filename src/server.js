const express = require('express');
const path = require('path');
const config = require('./config');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const ALLOWED_ORIGINS = new Set(
  (process.env.CORS_ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)
);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  res.setHeader('Vary', 'Origin');

  // Requests without an Origin header (same-origin navigation, curl, server-to-server) get no CORS headers
  if (!origin) {
    return next();
  }

  // Same-origin requests (browsers send Origin on same-origin POSTs) are not cross-origin
  const sameOrigin = origin === req.protocol + '://' + req.headers.host;

  // Fail closed: any cross-origin request from an origin outside the allow-list is rejected
  if (!sameOrigin && !ALLOWED_ORIGINS.has(origin)) {
    return res.status(403).json({ error: 'Origin not allowed' });
  }

  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

app.use('/auth', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/files', require('./routes/files'));
app.use('/admin', require('./routes/admin'));
app.use('/', require('./routes/misc'));

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, stack: err.stack });
});

app.listen(config.port, '0.0.0.0', () => console.log('listening on ' + config.port));
