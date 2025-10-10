const path = require("path");
const fs = require("fs");                     // for ensuring results dir
const express = require("express");
const bodyParser = require("body-parser");
const { exec } = require("child_process");

const app = express();
app.use(bodyParser.json());

// -------------------- Mock user DB --------------------
let users = [{ email: "test@example.com", password: "123456" }];

// -------------------- Auth endpoints --------------------
app.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find((u) => u.email === email && u.password === password);
  if (user) return res.status(200).json({ message: "Login success" });
  return res.status(401).json({ error: "Invalid" });
});

app.post("/register", (req, res) => {
  const { email, password } = req.body || {};
  if (users.find((u) => u.email === email)) return res.status(400).json({ error: "Exists" });
  users.push({ email, password });
  return res.status(200).json({ message: "Registered" });
});

app.post("/forgot", (req, res) => {
  console.log("Password reset email (mock) for:", req.body?.email);
  return res.json({ message: "Email sent" });
});

// -------------------- Run Tests (keeps exec, adds quoting + absolute paths) --------------------
app.post("/run-tests", (req, res) => {
  const { base_url } = req.body || {};
  if (!base_url || !/^https?:\/\//i.test(base_url)) {
    return res.status(400).json({ error: "valid base_url required (http/https)" });
  }

  // Resolve from project root
  const root = path.join(__dirname, "..");
  const testFile = path.join(root, "tests", "test_exploratory_tool.py");
  const resultsDir = path.join(root, "results");
  const reportFile = path.join(resultsDir, "results.json");

  if (!fs.existsSync(resultsDir)) fs.mkdirSync(resultsDir, { recursive: true });

  // Quote everything to avoid path/url issues; run from project root
 // const cmd = `pytest "${testFile}" --base-url="${base_url}" --json-report --json-report-file="${reportFile}"`;
 const cmd = `python3 -m pytest -s "${testFile}" --base-url="${base_url}" --json-report --json-report-file="${reportFile}"`;


  exec(cmd, { cwd: root }, (error, stdout, stderr) => {
    if (error) {
      console.error(stderr || error);
      console.log(stdout);
      console.error(stderr);
      return res.status(500).json({ error: "Test run failed", stderr: String(stderr || error), stdout });
    }
    return res.json({ message: "Tests complete", stdout });
  });
});

// -------------------- Static frontend + routes --------------------
// Serve the frontend folder (makes CSS/JS available)
app.use(express.static(path.join(__dirname, "../frontend")));

// Serve results JSON (optional but handy for Sessions/Reports pages)
app.use("/results", express.static(path.join(__dirname, "../results")));

// Sessions page route: http://localhost:3000/session
app.get("/session", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/session.html"));
});

// -------------------- Start server --------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));