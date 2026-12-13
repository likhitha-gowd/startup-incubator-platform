const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

// Connect Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ===================== ROUTES =====================

// Auth
app.use("/api/auth", require("./routes/authRoutes"));

// Startups
app.use("/api/startups", require("./routes/startupRoutes"));

// Mentors
app.use("/api/mentors", require("./routes/mentorRoutes"));

// Investors
app.use("/api/investors", require("./routes/investorRoutes"));

// Mentorship Requests
app.use(
  "/api/requests",
  require("./routes/mentorshipRequestRoutes")
);

// Dashboard
app.use(
  "/api/dashboard",
  require("./routes/dashboardRoutes")
);

// Startup Advisor AI
app.use(
  "/api/startup-advisor",
  require("./routes/startupAdvisorRoutes")
);

// ✅ NEW Pitch Deck Route
app.use(
  "/api/pitch-deck",
  require("./routes/pitchDeckRoutes")
);

// Home Route
app.get("/", (req, res) => {
  res.send("🚀 Startup Incubator API Running");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});