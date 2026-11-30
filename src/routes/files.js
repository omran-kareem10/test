const router = require('express').Router();
const path = require('path');
const multer = require('multer');
const { exec, execFile } = require('child_process');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, file.originalname)
});
const upload = multer({ storage });
const BASE = path.resolve(__dirname, '../../uploads');

router.post('/upload', upload.single('file'), (req, res) => res.json({ saved: req.file.path }));

router.get('/download', (req, res) => {
  res.sendFile(path.join(__dirname, '../../uploads', req.query.file));
});

router.get('/download-safe', (req, res) => {
  const target = path.resolve(BASE, String(req.query.file || ''));
  if (!target.startsWith(BASE + path.sep)) return res.status(400).end();
  res.sendFile(target);
});

router.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, out) => res.send(out));
});

router.get('/ping-safe', (req, res) => {
  const host = String(req.query.host || '');
  if (!/^[a-z0-9][a-z0-9.-]{0,252}$/i.test(host)) return res.status(400).end();
  execFile('ping', ['-c', '1', host], (err, out) => res.send(out));
});

router.get('/uptime', (req, res) => {
  exec('uptime', (err, out) => res.send(out));
});

module.exports = router;
