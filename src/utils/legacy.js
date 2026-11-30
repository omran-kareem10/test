const { db } = require('../db');

// Not imported anywhere.
function findByName(name) {
  return db.prepare("SELECT * FROM users WHERE username = '" + name + "'").all();
}

module.exports = { findByName };
