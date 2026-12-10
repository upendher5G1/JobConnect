import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Clock,
  Building2,
  CalendarDays,
  IndianRupee,
  CheckCircle,
} from "lucide-react";

import API from "../../../api/axios";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Application form states
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [resume, setResume] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationError, setApplicationError] = useState("");

  // Fetch job details
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/jobs/${id}`);
        setJob(response.data.job);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]);

  // Submit job application
  const handleApply = async (e) => {
    e.preventDefault();

    setApplying(true);
    setApplicationMessage("");
    setApplicationError("");

    try {
      const token = sessionStorage.getItem("token");

      const response = await API.post(
        `/applications/${id}/apply`,
        {
          resume: resume.trim(),
          coverLetter: coverLetter.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplicationMessage(
        response.data.message || "Application submitted successfully!"
      );

      setResume("");
      setCoverLetter("");
      setShowApplicationForm(false);
    } catch (err) {
      setApplicationError(
        err.response?.data?.message ||
          "Unable to submit your application. Please try again."
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="job-details-status">
        <p>Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="job-details-status">
        <p>{error || "Job not found."}</p>
        <button onClick={() => navigate("/jobs")}>
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <div className="job-details-container">

        {/* Back Button */}
        <button
          className="job-back-button"
          onClick={() => navigate("/jobs")}
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </button>

        {/* Job Header */}
        <div className="job-details-header">
          <div className="job-company-icon">
            <Building2 size={32} />
          </div>

          <div className="job-details-heading">
            <h1>{job.title}</h1>
            <h3>{job.company}</h3>

            <div className="job-details-meta">
              <span>
                <MapPin size={16} />
                {job.location}
              </span>

              <span>
                <Briefcase size={16} />
                {job.jobType}
              </span>

              <span>
                <Clock size={16} />
                {job.experienceLevel}
              </span>

              <span>
                <IndianRupee size={16} />
                {job.salary || "Not disclosed"}
              </span>
            </div>
          </div>
        </div>

        {/* Application Feedback */}
        {applicationMessage && (
          <div className="application-success">
            <CheckCircle size={20} />
            {applicationMessage}
          </div>
        )}

        {applicationError && (
          <div className="application-error">
            {applicationError}
          </div>
        )}

        {/* Main Content */}
        <div className="job-details-layout">

          {/* Left Content */}
          <div className="job-details-main">

            {/* Description */}
            <section className="job-details-card">
              <h2>Job Description</h2>
              <p className="job-description-text">
                {job.description}
              </p>
            </section>

            {/* Skills */}
            <section className="job-details-card">
              <h2>Required Skills</h2>

              <div className="job-skills-list">
                {job.skills?.length > 0 ? (
                  job.skills.map((skill, index) => (
                    <span key={index} className="job-skill-tag">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p>No specific skills listed.</p>
                )}
              </div>
            </section>

            {/* Requirements */}
            <section className="job-details-card">
              <h2>Requirements</h2>

              {job.requirements?.length > 0 ? (
                <ul className="job-requirements-list">
                  {job.requirements.map((requirement, index) => (
                    <li key={index}>{requirement}</li>
                  ))}
                </ul>
              ) : (
                <p>No additional requirements listed.</p>
              )}
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="job-details-sidebar">

            <div className="job-details-card job-overview-card">
              <h2>Job Overview</h2>

              <div className="job-overview-item">
                <Briefcase size={19} />
                <div>
                  <small>Job Type</small>
                  <p>{job.jobType}</p>
                </div>
              </div>

              <div className="job-overview-item">
                <Clock size={19} />
                <div>
                  <small>Experience</small>
                  <p>{job.experienceLevel}</p>
                </div>
              </div>

              <div className="job-overview-item">
                <MapPin size={19} />
                <div>
                  <small>Location</small>
                  <p>{job.location}</p>
                </div>
              </div>

              <div className="job-overview-item">
                <IndianRupee size={19} />
                <div>
                  <small>Salary</small>
                  <p>{job.salary || "Not disclosed"}</p>
                </div>
              </div>

              <div className="job-overview-item">
                <CalendarDays size={19} />
                <div>
                  <small>Posted On</small>
                  <p>
                    {job.createdAt
                      ? new Date(job.createdAt).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>
              </div>

              {/* Apply Button */}
              {!showApplicationForm && (
                <button
                  className="job-apply-button"
                  onClick={() => {
                    setApplicationError("");
                    setApplicationMessage("");
                    setShowApplicationForm(true);
                  }}
                >
                  Apply Now
                </button>
              )}
            </div>

          </aside>
        </div>

        {/* Application Form */}
        {showApplicationForm && (
          <div className="application-form-card">
            <h2>Submit Your Application</h2>
            <p>
              Complete the details below to apply for this position.
            </p>

            <form onSubmit={handleApply}>
              <div className="application-form-group">
                <label htmlFor="resume">Resume URL *</label>

                <input
                  id="resume"
                  type="url"
                  value={resume}
                  onChange={(e) => setResume(e.target.value)}
                  placeholder="https://example.com/my-resume.pdf"
                  required
                />

                <small>
                  Enter a link to your uploaded resume.
                </small>
              </div>

              <div className="application-form-group">
                <label htmlFor="coverLetter">Cover Letter</label>

                <textarea
                  id="coverLetter"
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Explain why you are suitable for this position..."
                  rows={6}
                />
              </div>

              <div className="application-form-actions">
                <button
                  type="submit"
                  className="job-apply-button"
                  disabled={applying}
                >
                  {applying
                    ? "Submitting..."
                    : "Submit Application"}
                </button>

                <button
                  type="button"
                  className="application-cancel-button"
                  onClick={() => setShowApplicationForm(false)}
                  disabled={applying}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

export default JobDetails;