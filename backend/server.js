/*// backend/server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const subjectsRouter = require("./routes/subjects");
const teachersRouter = require("./routes/teachers");
const studentsRouter = require("./routes/students");
const classesRouter = require("./routes/classes");

const app = express(); // <- tạo app trước khi dùng

const PORT = 5000;

// Middleware
app.use(cors()); // Cho phép frontend call API
app.use(bodyParser.json());

// Routes
app.use("/api/subjects", subjectsRouter);
app.use("/api/teachers", teachersRouter);
app.use("/api/students", studentsRouter);
app.use("/api/classes", classesRouter);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server chạy tại http://localhost:${PORT}`);
});
*/
const express = require("express");
const path = require("path");
const app = express();

// Serve React build
app.use(express.static(path.join(__dirname, "../frontend/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
