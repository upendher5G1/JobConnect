
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, Trash2, PlusCircle } from "lucide-react";
import API from "../../../api/axios";

function ManageJobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingJob, setEditingJob] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/jobs/recruiter/my-jobs");
      setJobs(response.data.jobs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await API.delete(`/jobs/${id}`);
      setJobs((previous) => previous.filter((job) => job._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete job.");
    }
  };

  const handleEditChange = (e) => {
    setEditingJob({
      ...editingJob,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...editingJob,
        skills: typeof editingJob.skills === "string"
          ? editingJob.skills.split(",").map((item) => item.trim()).filter(Boolean)
          : editingJob.skills,
        requirements: typeof editingJob.requirements === "string"
          ? editingJob.requirements.split("\n").map((item) => item.trim()).filter(Boolean)
          : editingJob.requirements,
      };

      const response = await API.put(`/jobs/${editingJob._id}`, payload);

      setJobs((previous) =>
        previous.map((job) =>
          job._id === editingJob._id ? response.data.job : job
        )
      );

      setEditingJob(null);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update job.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="applications-status">Loading your jobs...</div>;

  return (
    <div className="recruiter-form-page">
      <div className="recruiter-form-container recruiter-manage-container">
        <button
          className="recruiter-back-button"
          onClick={() => navigate("/recruiter/dashboard")}
        >
          <ArrowLeft size={18} /> Dashboard
        </button>

        <div className="manage-jobs-heading">
          <div>
            <h1>Manage Jobs</h1>
            <p>View, edit and delete your job postings.</p>
          </div>

          <button
            className="manage-add-button"
            onClick={() => navigate("/recruiter/post-job")}
          >
            <PlusCircle size={18} /> Post Job
          </button>
        </div>

        {error && <div className="recruiter-error">{error}</div>}

        {editingJob && (
          <form className="recruiter-job-form edit-job-form" onSubmit={handleUpdate}>
            <h2>Edit Job</h2>

            <label>Job Title</label>
            <input name="title" value={editingJob.title || ""} onChange={handleEditChange} required />

            <label>Company</label>
            <input name="company" value={editingJob.company || ""} onChange={handleEditChange} required />

            <label>Location</label>
            <input name="location" value={editingJob.location || ""} onChange={handleEditChange} required />

            <label>Job Type</label>
            <select name="jobType" value={editingJob.jobType || "Full Time"} onChange={handleEditChange}>
              {["Full Time", "Part Time", "Internship", "Contract", "Remote", "Hybrid"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Experience Level</label>
            <select
              name="experienceLevel"
              value={editingJob.experienceLevel || "Fresher"}
              onChange={handleEditChange}
            >
              {["Fresher", "Entry Level", "1-3 Years", "3-5 Years", "5+ Years"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Salary</label>
            <input name="salary" value={editingJob.salary || ""} onChange={handleEditChange} />

            <label>Description</label>
            <textarea name="description" rows="5" value={editingJob.description || ""} onChange={handleEditChange} required />

            <label>Skills (comma separated)</label>
            <input
              name="skills"
              value={Array.isArray(editingJob.skills) ? editingJob.skills.join(", ") : editingJob.skills || ""}
              onChange={handleEditChange}
            />

            <label>Requirements (one per line)</label>
            <textarea
              name="requirements"
              rows="4"
              value={Array.isArray(editingJob.requirements) ? editingJob.requirements.join("\n") : editingJob.requirements || ""}
              onChange={handleEditChange}
            />

            <label>Status</label>
            <select name="status" value={editingJob.status || "Active"} onChange={handleEditChange}>
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
            </select>

            <div className="manage-edit-actions">
              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button type="button" onClick={() => setEditingJob(null)}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {jobs.length === 0 ? (
          <div className="applications-empty">
            <h2>No Jobs Posted Yet</h2>
            <p>Create your first job opening.</p>
            <button onClick={() => navigate("/recruiter/post-job")}>
              Post a Job
            </button>
          </div>
        ) : (
          <div className="recruiter-jobs-list">
            {jobs.map((job) => (
              <div className="recruiter-job-card" key={job._id}>
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.company} · {job.location}</p>
                  <span className={`recruiter-job-status ${job.status === "Active" ? "active" : "closed"}`}>
                    {job.status}
                  </span>
                </div>

                <div className="recruiter-job-actions">
                  <button onClick={() => navigate(`/recruiter/applicants/${job._id}`)}>
                    Applicants
                  </button>
                  <button onClick={() => setEditingJob({ ...job })}>
                    <Edit size={16} /> Edit
                  </button>
                  <button className="delete-job-button" onClick={() => handleDelete(job._id)}>
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageJobs;
