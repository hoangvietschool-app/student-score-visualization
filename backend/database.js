// backend/database.js
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "school.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("❌ Lỗi kết nối DB:", err);
  else console.log("✅ Kết nối SQLite thành công!");
});

// Tạo bảng subjects nếu chưa có
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS subjects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE,
      name TEXT
    )
  `);
});
// database.js
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS teachers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT
    )
  `);
});

module.exports = db;
