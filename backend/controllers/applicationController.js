import Application from "../models/Application.js";
import Job from "../models/Job.js";

export const applyForJob = async (req, res) => {
  try {
    const { resume, coverLetter = "" } = req.body;
    const { jobId } = req.params;
    if (!resume || typeof resume !== "string" || !resume.trim()) {
      return res.status(400).json({ success: false, message: "Please provide your resume URL." });
    }
    const job = await Job.findOne({ _id: jobId, status: "Active" });
    if (!job) return res.status(404).json({ success: false, message: "Job not found or no longer active." });
    const application = await Application.create({ job: jobId, applicant: req.user.id, resume: resume.trim(), coverLetter });
    return res.status(201).json({ success: true, message: "Job application submitted successfully.", application });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "You have already applied for this job." });
    if (error.name === "ValidationError" || error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid application details or job ID." });
    console.error("Apply for job error:", error);
    return res.status(500).json({ success: false, message: "Failed to submit job application." });
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id })
      .populate({ path: "job", select: "title company location salary jobType status" })
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: applications.length, applications });
  } catch (error) {
    console.error("Get applications error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch applications." });
  }
};

export const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, applicant: req.user.id })
      .populate("job", "title company location salary jobType");
    if (!application) return res.status(404).json({ success: false, message: "Application not found." });
    return res.status(200).json({ success: true, application });
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid application ID." });
    console.error("Get application error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch application." });
  }
};

export const withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, applicant: req.user.id });
    if (!application) return res.status(404).json({ success: false, message: "Application not found." });
    if (["Accepted", "Rejected"].includes(application.status)) {
      return res.status(400).json({ success: false, message: "This application can no longer be withdrawn." });
    }
    await application.deleteOne();
    return res.status(200).json({ success: true, message: "Application withdrawn successfully." });
  } catch (error) {
    console.error("Withdraw application error:", error);
    return res.status(500).json({ success: false, message: "Failed to withdraw application." });
  }
};

export const getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.jobId, recruiter: req.user.id });
    if (!job) return res.status(404).json({ success: false, message: "Job not found or access denied." });
    const applications = await Application.find({ job: job._id })
      .populate("applicant", "name email phone location headline skills resume")
      .populate("job", "title company")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: applications.length, job, applications });
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid job ID." });
    console.error("Get applicants error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch applicants." });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Pending", "Reviewed", "Shortlisted", "Rejected", "Accepted"];
    if (!allowed.includes(status)) return res.status(400).json({ success: false, message: "Invalid application status." });
    const application = await Application.findById(req.params.id).populate("job");
    if (!application) return res.status(404).json({ success: false, message: "Application not found." });
    if (!application.job || String(application.job.recruiter) !== String(req.user.id)) {
      return res.status(403).json({ success: false, message: "You cannot update this application." });
    }
    application.status = status;
    await application.save();
    return res.status(200).json({ success: true, message: "Application status updated.", application });
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ success: false, message: "Invalid application ID." });
    console.error("Update application status error:", error);
    return res.status(500).json({ success: false, message: "Failed to update application status." });
  }
};
