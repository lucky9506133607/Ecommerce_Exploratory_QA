const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const { exec } = require("child_process");
const app = express();
app.use(bodyParser.json());

// Mock user DB
let users = [{ email: "test@example.com", password: "123456" }];

// Login
app.post("/login", (req,res)=>{
  const {email,password} = req.body;
  let user = users.find(u=>u.email===email && u.password===password);
  if (user) return res.status(200).json({message:"Login success"});
  res.status(401).json({error:"Invalid"});
});

// Register
app.post("/register", (req,res)=>{
  const {email,password} = req.body;
  if (users.find(u=>u.email===email)) return res.status(400).json({error:"Exists"});
  users.push({email,password});
  res.status(200).json({message:"Registered"});
});

// Forgot
app.post("/forgot", (req,res)=>{
  console.log("Password reset email (mock) for:", req.body.email);
  res.json({message:"Email sent"});
});

// Run Tests
app.post("/run-tests", (req,res)=>{
  const { base_url } = req.body;
  exec(`pytest tests/test_exploratory_tool.py --base-url=${base_url} --json-report --json-report-file=results/results.json`,
    (error, stdout, stderr)=>{
      if (error) {
        console.error(stderr);
        return res.status(500).json({error:"Test run failed"});
      }
      res.json({message:"Tests complete", stdout:stdout});
  });
});

// Serve the frontend folder (✅ this line makes CSS/JS available)

app.use(express.static(path.join(__dirname, "../frontend")));

// Serve results JSON (optional but recommended)
app.use("/results", express.static(path.join(__dirname, "../results")));

// Sessions page route: http://localhost:3000/session
app.get("/session", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/session.html"));
});

// Start server
app.listen(3000, () => console.log("✅ Backend running on http://localhost:3000"));
