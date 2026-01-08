import express from "express";
import { getUserProfile, updateUserProfile } from "../controllers/users.controller.js";
import { requireRole } from "../middlewares/auth.js";

const router = express.Router();

// Get user profile by ID
router.get("/profile/:userId", requireRole(['candidate', 'recruiter', 'admin']), getUserProfile);

// Update user profile
router.put("/profile", requireRole(['candidate', 'recruiter', 'admin']), updateUserProfile);

export default router;