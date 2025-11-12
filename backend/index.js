const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
app.use(cors());
app.use(express.json());
app.post("/subjects", (req, res) => {
  const { code, name } = req.body;

  db.run(
    "INSERT INTO subjects (code, name) VALUES (?, ?)",
    [code, name],
    function (err) {
      if (err) {
        return res.status(400).json({ error: "Mã môn đã tồn tại hoặc dữ liệu không hợp lệ" });
      }
      res.json({ success: true, id: this.lastID });
    }
  );
});
app.get("/subjects", (req, res) => {
  db.all("SELECT * FROM subjects", (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});
app.listen(3001, () => {
  console.log("✅ Backend chạy tại http://localhost:3001");
});
