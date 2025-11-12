// backend/routes/classes.js
const express = require("express");
const router = express.Router();
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./database.db");

// Tạo bảng nếu chưa có
db.run(`
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  )
`);

// === LẤY DANH SÁCH LỚP ===
router.get("/", (req, res) => {
  db.all("SELECT * FROM classes ORDER BY id", [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// === THÊM LỚP MỚI ===
router.post("/", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Thiếu tên lớp" });

  db.run("INSERT INTO classes (name) VALUES (?)", [name], function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ id: this.lastID, name });
  });
});

// === CẬP NHẬT LỚP ===
router.put("/:id", (req, res) => {
  const { name } = req.body;
  db.run("UPDATE classes SET name = ? WHERE id = ?", [name, req.params.id], function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ id: req.params.id, name });
  });
});

// === XÓA LỚP ===
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM classes WHERE id = ?", [req.params.id], function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ deleted: true });
  });
});

// === XÓA NHIỀU LỚP ===
router.post("/delete-multiple", (req, res) => {
  const { ids } = req.body;
  if (!ids || ids.length === 0) return res.status(400).json({ error: "Không có lớp nào để xóa" });

  const placeholders = ids.map(() => "?").join(",");
  db.run(`DELETE FROM classes WHERE id IN (${placeholders})`, ids, function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ deleted: this.changes });
  });
});

module.exports = router;
