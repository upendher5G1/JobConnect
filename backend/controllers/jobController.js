import Job from "../models/Job.js";

// Create a job
export const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      experienceLevel,
      salary,
      description,
      requirements,
      skills,
      applicationDeadline,
    } = req.body;

    if (
      !title ||
      !company ||
      !location ||
      !jobType ||
      !experienceLevel ||
      !description
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      jobType,
      experienceLevel,
      salary,
      description,
      requirements,
      skills,
      applicationDeadline,
      recruiter: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Job posted successfully.",
      job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create job.",
    });
  }
};

// Get all active jobs (public)
export const getJobs = async (req, res) => {
  try {
    const {
      search,
      location,
      jobType,
      experienceLevel,
    } = req.query;

    const filter = { status: "Active" };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { skills: { $regex: search, $options: "i" } },
      ];
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (jobType) filter.jobType = jobType;
    if (experienceLevel) filter.experienceLevel = experienceLevel;

    const jobs = await Job.find(filter)
      .populate("recruiter", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs.",
    });
  }
};

// Get one active job
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      status: "Active",
    }).populate("recruiter", "name email");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    res.status(200).json({ success: true, job });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch job.",
    });
  }
};

// Get jobs posted by logged-in recruiter
export const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      recruiter: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch your jobs.",
    });
  }
};

// Update recruiter's own job
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      recruiter: req.user.id,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or access denied.",
      });
    }

    const allowedFields = [
      "title",
      "company",
      "location",
      "jobType",
      "experienceLevel",
      "salary",
      "description",
      "requirements",
      "skills",
      "status",
      "applicationDeadline",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    await job.save();

    res.status(200).json({
      success: true,
      message: "Job updated successfully.",
      job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update job.",
    });
  }
};

// Delete recruiter's own job
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      recruiter: req.user.id,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or access denied.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete job.",
    });
  }
};