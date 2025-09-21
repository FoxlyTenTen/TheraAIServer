const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Store milestones in memory
let milestones = [];

// Endpoint for n8n to send milestones (POST)
app.post("/api/milestones", (req, res) => {
  const data = req.body;
  console.log("📥 Received milestones from n8n:", data);

  milestones = data.milestones || []; // only keep the array
  res.json({ status: "ok", count: milestones.length });
});

// Endpoint for React frontend to fetch milestones (GET)
app.get("/api/milestones", (req, res) => {
  res.json(milestones); // return array only
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
