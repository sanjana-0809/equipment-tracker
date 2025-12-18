
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./equipment.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS equipment (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    status TEXT NOT NULL,
    last_cleaned TEXT NOT NULL
  )`);
});

module.exports = db;
