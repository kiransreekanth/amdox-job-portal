import { Router } from "express";
import {
  createApplication,
  getMyApplications,
  checkApplicationStatus,
  getJobApplications,
  updateApplicationStatus,
  getApplicationById
} from "../controllers/applications.controller.js";
import { protect } from "../middlewares/auth.js";
import requireRole from "../middlewares/requireRole.js";

const router = Router();

// All routes require authentication
router.use(protect);

// Candidate routes
router.post("/", createApplication); // Submit application
router.get("/my-applications", getMyApplications); // Get my applications
router.get("/check/:jobId", checkApplicationStatus); // Check if applied to job
router.get("/:id", getApplicationById); // Get single application

// Recruiter/Admin routes
router.get("/job/:jobId", getJobApplications); // Get all applications for a job
router.patch("/:id/status", requireRole("recruiter", "admin"), updateApplicationStatus); // Update application status

export default router;