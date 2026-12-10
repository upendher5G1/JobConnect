import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

export const getAdminOverview = async (_req, res) => {
  try {
    const [users, jobseekers, recruiters, jobs, activeJobs, applications] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "jobseeker" }),
      User.countDocuments({ role: "recruiter" }),
      Job.countDocuments(),
      Job.countDocuments({ status: "Active" }),
      Application.countDocuments(),
    ]);
    return res.json({ success: true, stats: { users, jobseekers, recruiters, jobs, activeJobs, applications } });
  } catch (error) {
    console.error("Admin overview error:", error);
    return res.status(500).json({ success: false, message: "Unable to load admin overview." });
  }
};

export const getAdminUsers = async (_req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 }).limit(500);
    return res.json({ success: true, users });
  } catch (error) {
    console.error("Admin users error:", error);
    return res.status(500).json({ success: false, message: "Unable to load users." });
  }
};

export const setUserActive = async (req, res) => {
  try {
    if (String(req.params.id) === String(req.user.id)) {
      return res.status(400).json({ success: false, message: "You cannot deactivate your own account." });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    if (user.role === "admin" && req.body.isActive === false) {
      return res.status(403).json({
        success: false,
        message: "Admin accounts cannot be deactivated here."
      });
    }

      user.isActive = req.body.isActive === true;
    await user.save();
    return res.json({ success: true, message: "User account updated.", user: { _id: user._id, isActive: user.isActive } });
  } catch (error) {
    console.error("Admin update user error:", error);
    return res.status(500).json({ success: false, message: "Unable to update user." });
  }
};

export const getAdminJobs = async (_req, res) => {
  try {
    const jobs = await Job.find().populate("recruiter", "name email").sort({ createdAt: -1 }).limit(500);
    return res.json({ success: true, jobs });
  } catch (error) {
    console.error("Admin jobs error:", error);
    return res.status(500).json({ success: false, message: "Unable to load jobs." });
  }
};

export const removeAdminJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: "Job not found." });
    // Applications are retained for audit/history; their job reference may become null when populated.
    return res.json({ success: true, message: "Job removed." });
  } catch (error) {
    console.error("Admin delete job error:", error);
    return res.status(500).json({ success: false, message: "Unable to remove job." });
  }
};

export const getAdminApplications = async (_req, res) => {
  try {
    const applications = await Application.find()
      .populate("applicant", "name email")
      .populate("job", "title company recruiter")
      .sort({ createdAt: -1 }).limit(500);
    return res.json({ success: true, applications });
  } catch (error) {
    console.error("Admin applications error:", error);
    return res.status(500).json({ success: false, message: "Unable to load applications." });
  }
};
