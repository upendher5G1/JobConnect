import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FileText, Users } from "lucide-react";
import API from "../../../api/axios";

function Applicants() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    let active = true;
    API.get(`/applications/job/${jobId}`)
      .then(({ data }) => {
        if (!active) return;
        setApplications(data.applications || []);
        setJob(data.job || null);
      })
      .catch((err) => setError(err.response?.data?.message || "Unable to load applicants."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [jobId]);

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);
      const { data } = await API.patch(`/applications/${id}/status`, { status });
      setApplications((items) => items.map((item) => item._id === id ? { ...item, status: data.application.status } : item));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update application status.");
    } finally {
      setUpdatingId("");
    }
  };

  if (loading) return <div className="applications-status">Loading applicants...</div>;
  return (
    <div className="recruiter-form-page">
      <div className="recruiter-form-container recruiter-manage-container">
        <button className="recruiter-back-button" onClick={() => navigate("/recruiter/my-jobs")}><ArrowLeft size={18} /> Back to My Jobs</button>
        <h1>Applicants</h1>
        <p>{job?.title || "Job applications"} {job?.company ? `at ${job.company}` : ""}</p>
        {error && <div className="recruiter-error">{error}</div>}
        <div className="applicants-count"><Users size={20} /> {applications.length} applicants</div>
        {!applications.length ? <div className="applications-empty"><h2>No applicants yet</h2><p>Applications for this job will appear here.</p></div> : (
          <div className="applicants-list">
            {applications.map((application) => {
              const candidate = application.applicant || {};
              return <article className="applicant-card" key={application._id}>
                <div className="applicant-card-heading"><div><h3>{candidate.name || "Candidate"}</h3><p>{candidate.email || "Email unavailable"}</p></div><span className={`application-status status-${String(application.status).toLowerCase()}`}>{application.status}</span></div>
                <div className="applicant-details">
                  {candidate.phone && <p>Phone: {candidate.phone}</p>}
                  {candidate.location && <p>Location: {candidate.location}</p>}
                  {candidate.headline && <p>{candidate.headline}</p>}
                  {candidate.skills?.length > 0 && <p>Skills: {candidate.skills.join(", ")}</p>}
                  {application.coverLetter && <p>Cover letter: {application.coverLetter}</p>}
                </div>
                {application.resume && <a className="applicant-resume-link" href={application.resume} target="_blank" rel="noreferrer"><FileText size={16} /> View Resume</a>}
                <div className="applicant-status-control"><label>Application status</label><select value={application.status} disabled={updatingId === application._id} onChange={(e) => updateStatus(application._id, e.target.value)}>{["Pending", "Reviewed", "Shortlisted", "Rejected", "Accepted"].map((status) => <option key={status}>{status}</option>)}</select></div>
                <small className="applicant-date">Applied {new Date(application.createdAt).toLocaleDateString()}</small>
              </article>;
            })}
          </div>
        )}
      </div>
    </div>
  );
}
export default Applicants;
