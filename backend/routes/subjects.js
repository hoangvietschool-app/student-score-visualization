const express = require("express");
const router = express.Router();
const db = require("../database");

// GET all subjects
router.get("/", (req, res) => {
  db.all("SELECT * FROM subjects ORDER BY id ASC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST add new subject
router.post("/", (req, res) => {
  const { code, name } = req.body;
  if (!code || !name)
    return res.status(400).json({ error: "Thiếu dữ liệu code hoặc name" });

  const stmt = db.prepare("INSERT INTO subjects (code, name) VALUES (?, ?)");
  stmt.run([code, name], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, code, name });
  });
  stmt.finalize();
});

// PUT update subject
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { code, name } = req.body;
  db.run(
    "UPDATE subjects SET code = ?, name = ? WHERE id = ?",
    [code, name, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// DELETE subject
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM subjects WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;
