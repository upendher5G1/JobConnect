import express from "express";

import {
  getMyProfile,
  updateMyProfile
} from "../controllers/profileController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in user's profile
router.get("/profile", protect, getMyProfile);

// Update Job Seeker profile
router.put(
  "/profile",
  protect,
  authorize("jobseeker"),
  updateMyProfile
);

// Existing role verification routes
router.get(
  "/jobseeker",
  protect,
  authorize("jobseeker"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Job Seeker"
    });
  }
);

router.get(
  "/recruiter",
  protect,
  authorize("recruiter"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Recruiter"
    });
  }
);

export default router;