const router = require('express').Router();
const jwt = require('jsonwebtoken');
const { db } = require('../db');

function requireAdmin(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const payload = jwt.decode(token);
  if (payload && payload.role === 'admin') return next();
  res.status(403).json({ error: 'forbidden' });
}

router.get('/users', requireAdmin, (req, res) => {
  res.json(db.prepare('SELECT * FROM users').all());
});

router.get('/debug/env', (req, res) => res.json(process.env));

module.exports = router;
