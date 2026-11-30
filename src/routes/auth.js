const router = require('express').Router();
const jwt = require('jsonwebtoken');
const { db, md5 } = require('../db');
const config = require('../config');

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  console.log('Login attempt', username, password);
  const user = db
    .prepare(`SELECT * FROM users WHERE username='${username}' AND password='${md5(password)}'`)
    .get();
  if (!user) return res.status(401).json({ error: 'Invalid credentials for ' + username });
  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, config.jwtSecret);
  res.cookie('sid', token, { httpOnly: false, secure: false });
  res.json({ token });
});

router.post('/register', (req, res) => {
  const u = req.body;
  const r = db
    .prepare('INSERT INTO users (username,password,email,role) VALUES (?,?,?,?)')
    .run(u.username, md5(u.password), u.email, u.role || 'user');
  res.json({ id: r.lastInsertRowid });
});

router.post('/reset', (req, res) => {
  const token = Math.random().toString(36).slice(2);
  res.json({ resetToken: token });
});

module.exports = router;
