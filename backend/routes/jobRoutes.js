import express from "express";

import {
  createJob,
  getJobs,
  getJobById,
  getRecruiterJobs,
  updateJob,
  deleteJob,
} from "../controllers/jobController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public job listing
router.get("/", getJobs);
router.get("/:id", getJobById);

// Recruiter job management
router.post(
  "/",
  protect,
  authorize("recruiter"),
  createJob
);

router.get(
  "/recruiter/my-jobs",
  protect,
  authorize("recruiter"),
  getRecruiterJobs
);

router.put(
  "/:id",
  protect,
  authorize("recruiter"),
  updateJob
);

router.delete(
  "/:id",
  protect,
  authorize("recruiter"),
  deleteJob
);

export default router;