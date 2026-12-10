import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import {
  getAdminOverview,
  getAdminUsers,
  setUserActive,
  getAdminJobs,
  removeAdminJob,
  getAdminApplications,
} from "../controllers/adminController.js";

const router = express.Router();
router.use(protect, authorize("admin"));
router.get("/overview", getAdminOverview);
router.get("/users", getAdminUsers);
router.patch("/users/:id/status", setUserActive);
router.get("/jobs", getAdminJobs);
router.delete("/jobs/:id", removeAdminJob);
router.get("/applications", getAdminApplications);
export default router;
