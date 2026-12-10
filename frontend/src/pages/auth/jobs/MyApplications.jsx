import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Briefcase, MapPin, IndianRupee, CalendarDays, RefreshCw, Trash2, FileText } from "lucide-react";
import API from "../../../api/axios";

function MyApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [withdrawingId, setWithdrawingId] = useState("");

  const fetchApplications = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await API.get("/applications/my-applications");
      const list = data?.applications ?? data?.data ?? data?.results ?? [];
      setApplications(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load applications. Please sign in again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApplications(); }, []);

  const withdraw = async (id) => {
    if (!window.confirm("Withdraw this job application?")) return;
    setWithdrawingId(id);
    setError("");
    try {
      await API.delete(`/applications/${id}`);
      setApplications((items) => items.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to withdraw application.");
    } finally {
      setWithdrawingId("");
    }
  };

  const statusClass = (status) => `application-status status-${String(status || "pending").toLowerCase()}`;

  return <div className="my-applications-page">
    <div className="my-applications-container">
      <div className="applications-header">
        <div>
          <button className="applications-back-button" onClick={() => navigate("/jobseeker/dashboard")}><ArrowLeft size={17}/> Back to Dashboard</button>
          <h1>My Applications</h1>
          <p>Track the progress of your job applications.</p>
        </div>
        <button className="applications-refresh-button" onClick={fetchApplications} disabled={loading}><RefreshCw size={17}/> Refresh</button>
      </div>
      {error && <div className="applications-error">{error}</div>}
      {loading ? <div className="applications-status">Loading your applications...</div> : <>
        <div className="applications-summary">
          <div><span>Total Applications</span><h2>{applications.length}</h2></div>
          <div><span>Pending</span><h2>{applications.filter((a) => a.status === "Pending").length}</h2></div>
          <div><span>Shortlisted</span><h2>{applications.filter((a) => a.status === "Shortlisted").length}</h2></div>
        </div>
        {!applications.length ? <div className="applications-empty"><FileText size={44}/><h2>No Applications Yet</h2><p>Your submitted applications will appear here. Browse jobs to get started.</p><button onClick={() => navigate("/jobs")}>Browse Jobs</button></div> : (
          <div className="applications-list">
            {applications.map((application) => {
              const job = application.job || {};
              return <article className="application-card" key={application._id}>
                <div className="application-card-header">
                  <div className="application-company-icon"><Briefcase size={25}/></div>
                  <div className="application-job-info"><h3>{job.title || "Job no longer available"}</h3><p>{job.company || "Company unavailable"}</p></div>
                  <span className={statusClass(application.status)}>{application.status || "Pending"}</span>
                </div>
                <div className="application-job-meta">
                  {job.location && <span><MapPin size={15}/>{job.location}</span>}
                  {job.jobType && <span><Briefcase size={15}/>{job.jobType}</span>}
                  {job.salary && <span><IndianRupee size={15}/>{job.salary}</span>}
                </div>
                <div className="application-card-footer">
                  <span className="application-date"><CalendarDays size={15}/> Applied {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : ""}</span>
                  <div className="application-actions">
                    {job._id && <button className="application-view-button" onClick={() => navigate(`/jobs/${job._id}`)}>View Job</button>}
                    {!['Accepted', 'Rejected'].includes(application.status) && <button className="application-withdraw-button" disabled={withdrawingId === application._id} onClick={() => withdraw(application._id)}><Trash2 size={15}/>{withdrawingId === application._id ? "Withdrawing..." : "Withdraw"}</button>}
                  </div>
                </div>
              </article>;
            })}
          </div>
        )}
      </>}
    </div>
  </div>;
}
export default MyApplications;
