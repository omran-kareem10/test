const router = require('express').Router();
const { db } = require('../db');

router.get('/search', (req, res) => {
  const rows = db
    .prepare(`SELECT id,username,email FROM users WHERE username LIKE '%${req.query.q}%'`)
    .all();
  res.json(rows);
});

router.get('/safe/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) return res.status(400).end();
  const u = db.prepare(`SELECT id,username FROM users WHERE id=${id}`).get();
  res.json(u);
});

router.get('/:id', (req, res) => {
  const u = db.prepare('SELECT id,username,email,ssn FROM users WHERE id=?').get(req.params.id);
  res.json(u);
});

module.exports = router;
