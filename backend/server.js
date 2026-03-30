const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const dietRoutes = require("./routes/dietRoutes");

const app = express();

// 🔥 IMPORTANT: Use dynamic port for Render
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/* ── ROOT ROUTE ── */
app.get("/", (req, res) => {
  res.send("🚀 BudgetBite Backend is Running");
});

/* ── ROUTES ── */
app.use("/api", userRoutes);
app.use("/api", dietRoutes);

/* ── START SERVER ── */
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});