// Load environment variables FIRST (ES Modules safe)
import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import jobsRoutes from "./routes/jobs.routes.js";
import usersRoutes from "./routes/users.routes.js";
import passport from "passport";
import session from "express-session";
import "./config/passport.js"; 
import applicationsRoutes from "./routes/applications.routes.js";

// ----------------------------
// Connect to MongoDB
// ----------------------------
connectDB();

// ----------------------------
// Express App
// ----------------------------
const app = express();

// ----------------------------
// Middleware
// ----------------------------
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// ----------------------------
// Session & Passport
// ----------------------------
app.use(
  session({
    secret: process.env.JWT_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// ----------------------------
// Routes
// ----------------------------
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobsRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/applications", applicationsRoutes);

// ----------------------------
// Health Check
// ----------------------------
app.get("/", (req, res) => {
  res.send("🚀 Job Portal API Running");
});

// ----------------------------
// 404 Handler
// ----------------------------
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.url} not found` });
});

// ----------------------------
// Global Error Handler
// ----------------------------
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// ----------------------------
// Start Server
// ----------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("MongoDB URI Loaded:", !!process.env.MONGO_URI);
  console.log("Google OAuth Loaded:", !!process.env.GOOGLE_CLIENT_ID);
});
