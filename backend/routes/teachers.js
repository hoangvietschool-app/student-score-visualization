// routes/teachers.js
const express = require("express");
const router = express.Router();
const db = require("../database");

// GET all teachers
router.get("/", (req, res) => {
  db.all("SELECT * FROM teachers ORDER BY id ASC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST add teacher
router.post("/", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Thiếu họ tên" });

  db.run("INSERT INTO teachers (name) VALUES (?)", [name], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, name });
  });
});

// PUT update teacher
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.run("UPDATE teachers SET name=? WHERE id=?", [name, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// DELETE teacher
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM teachers WHERE id=?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;
