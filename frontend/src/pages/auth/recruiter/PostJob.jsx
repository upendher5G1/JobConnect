
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import API from "../../../api/axios";

function PostJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "Full Time",
    experienceLevel: "Fresher",
    salary: "",
    description: "",
    skills: "",
    requirements: "",
    applicationDeadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        ...form,
        skills: form.skills.split(",").map((item) => item.trim()).filter(Boolean),
        requirements: form.requirements
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        applicationDeadline: form.applicationDeadline || undefined,
      };

      await API.post("/jobs", payload);

      setSuccess("Job posted successfully!");
      setTimeout(() => navigate("/recruiter/my-jobs"), 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to post job.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recruiter-form-page">
      <div className="recruiter-form-container">
        <button
          className="recruiter-back-button"
          onClick={() => navigate("/recruiter/dashboard")}
        >
          <ArrowLeft size={18} /> Dashboard
        </button>

        <h1>Post a New Job</h1>
        <p>Enter the details of your job opening.</p>

        {error && <div className="recruiter-error">{error}</div>}
        {success && <div className="recruiter-success">{success}</div>}

        <form className="recruiter-job-form" onSubmit={handleSubmit}>
          <label>Job Title *</label>
          <input name="title" value={form.title} onChange={handleChange} required />

          <label>Company *</label>
          <input name="company" value={form.company} onChange={handleChange} required />

          <label>Location *</label>
          <input name="location" value={form.location} onChange={handleChange} required />

          <div className="recruiter-form-grid">
            <div>
              <label>Job Type *</label>
              <select name="jobType" value={form.jobType} onChange={handleChange}>
                {["Full Time", "Part Time", "Internship", "Contract", "Remote", "Hybrid"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label>Experience Level *</label>
              <select
                name="experienceLevel"
                value={form.experienceLevel}
                onChange={handleChange}
              >
                {["Fresher", "Entry Level", "1-3 Years", "3-5 Years", "5+ Years"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>

          <label>Salary</label>
          <input
            name="salary"
            value={form.salary}
            onChange={handleChange}
            placeholder="e.g. 3-4 LPA"
          />

          <label>Job Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="6"
            required
          />

          <label>Skills (comma separated)</label>
          <input
            name="skills"
            value={form.skills}
            onChange={handleChange}
            placeholder="Python, Django, React, MongoDB"
          />

          <label>Requirements (one per line)</label>
          <textarea
            name="requirements"
            value={form.requirements}
            onChange={handleChange}
            rows="5"
            placeholder={"Bachelor's degree\nGood communication skills"}
          />

          <label>Application Deadline</label>
          <input
            type="date"
            name="applicationDeadline"
            value={form.applicationDeadline}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Posting..." : "Publish Job"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;
