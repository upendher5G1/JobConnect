import express from "express";
import {
  applyForJob,
  getMyApplications,
  getApplicationById,
  withdrawApplication,
  getJobApplicants,
  updateApplicationStatus,
} from "../controllers/applicationController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Job seeker routes
router.post("/:jobId/apply", protect, authorize("jobseeker"), applyForJob);
router.get("/my-applications", protect, authorize("jobseeker"), getMyApplications);
router.get("/:id", protect, authorize("jobseeker"), getApplicationById);
router.delete("/:id", protect, authorize("jobseeker"), withdrawApplication);

// Recruiter routes
router.get("/job/:jobId", protect, authorize("recruiter"), getJobApplicants);
router.patch("/:id/status", protect, authorize("recruiter"), updateApplicationStatus);

export default router;
