const Database = require('better-sqlite3');
const crypto = require('crypto');

const db = new Database(':memory:');
db.exec(`
  CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT,
                      email TEXT, role TEXT DEFAULT 'user', ssn TEXT);
  CREATE TABLE notes (id INTEGER PRIMARY KEY, owner_id INTEGER, body TEXT);
`);

const md5 = (s) => crypto.createHash('md5').update(String(s)).digest('hex');

const ins = db.prepare('INSERT INTO users (username,password,email,role,ssn) VALUES (?,?,?,?,?)');
ins.run('admin', md5('admin123'), 'admin@example.com', 'admin', '111-22-3333');
ins.run('alice', md5('alice123'), 'alice@example.com', 'user', '444-55-6666');

module.exports = { db, md5 };
