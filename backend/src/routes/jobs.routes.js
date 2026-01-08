import { Router } from "express";
import { createJob, listJobs, getJob, updateJob, deleteJob } from "../controllers/jobs.controller.js";
import { protect } from "../middlewares/auth.js";
import requireRole from "../middlewares/requireRole.js";

const r = Router();

// Public routes - anyone can view jobs
r.get("/", listJobs);
r.get("/:id", getJob);

// Protected routes - only recruiters and admins can post jobs
r.post("/", protect, requireRole("recruiter", "admin"), createJob);

// Update/Delete - recruiters can manage their own jobs, admins can manage all
r.patch("/:id", protect, updateJob);  // Controller checks ownership
r.delete("/:id", protect, deleteJob);  // Controller checks ownership

export default r;