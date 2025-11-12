// backend/routes/students.js
const express = require("express");
const router = express.Router();
const db = require("../database");

// Tạo bảng nếu chưa có
db.run(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE,
    name TEXT,
    dob TEXT,
    class TEXT
  )
`);

// Lấy danh sách học sinh
router.get("/", (req, res) => {
  db.all("SELECT * FROM students ORDER BY id", [], (err, rows) => {
    if (err) res.status(500).send(err);
    else res.json(rows);
  });
});

// Thêm học sinh
router.post("/", (req, res) => {
  const { code, name, dob, className } = req.body;
  db.run(
    `INSERT INTO students (code, name, dob, class) VALUES (?, ?, ?, ?)`,
    [code, name, dob, className],
    function (err) {
      if (err) return res.status(400).send(err.message);
      res.json({ id: this.lastID });
    }
  );
});

// Sửa học sinh
router.put("/:id", (req, res) => {
  const { code, name, dob, className } = req.body;
  db.run(
    `UPDATE students SET code=?, name=?, dob=?, class=? WHERE id=?`,
    [code, name, dob, className, req.params.id],
    function (err) {
      if (err) return res.status(400).send(err.message);
      res.sendStatus(200);
    }
  );
});

// Xóa học sinh
router.delete("/:id", (req, res) => {
  db.run(`DELETE FROM students WHERE id=?`, [req.params.id], function (err) {
    if (err) return res.status(400).send(err.message);
    res.sendStatus(200);
  });
});

module.exports = router;
