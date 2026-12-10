import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Users, Briefcase, FileText, LogOut, RefreshCw } from "lucide-react";
import API from "../../../api/axios";
import { useAuth } from "../../../context/AuthContext";

function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTab = async (selected = tab) => {
    setLoading(true); setError("");
    try {
      if (selected === "overview") {
        const { data } = await API.get("/admin/overview"); setStats(data.stats);
      } else if (selected === "users") {
        const { data } = await API.get("/admin/users"); setUsers(data.users || []);
      } else if (selected === "jobs") {
        const { data } = await API.get("/admin/jobs"); setJobs(data.jobs || []);
      } else if (selected === "applications") {
        const { data } = await API.get("/admin/applications"); setApplications(data.applications || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load admin data. Confirm this account has the admin role.");
    } finally { setLoading(false); }
  };

  useEffect(() => { loadTab(tab); }, [tab]);

  const toggleUser = async (item) => {
    try {
      await API.patch(`/admin/users/${item._id}/status`, { isActive: !item.isActive });
      setUsers((list) => list.map((u) => u._id === item._id ? { ...u, isActive: !u.isActive } : u));
    } catch (err) { setError(err.response?.data?.message || "Unable to update user."); }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Remove this job posting?")) return;
    try { await API.delete(`/admin/jobs/${id}`); setJobs((list) => list.filter((job) => job._id !== id)); }
    catch (err) { setError(err.response?.data?.message || "Unable to remove job."); }
  };

  const handleLogout = () => { logout(); navigate("/login"); };
  const tabs = [{ id: "overview", label: "Overview", icon: ShieldCheck }, { id: "users", label: "Users", icon: Users }, { id: "jobs", label: "Jobs", icon: Briefcase }, { id: "applications", label: "Applications", icon: FileText }];

  return <div className="admin-page">
    <header className="admin-header"><div><strong>JobConnect Admin</strong><span>Control panel</span></div><div className="admin-header-right">{user?.name}<button onClick={handleLogout}><LogOut size={16}/> Logout</button></div></header>
    <div className="admin-layout">
      <aside className="admin-sidebar">{tabs.map(({ id, label, icon: Icon }) => <button key={id} className={tab === id ? "selected" : ""} onClick={() => setTab(id)}><Icon size={18}/>{label}</button>)}</aside>
      <main className="admin-main"><div className="admin-title-row"><div><h1>{tabs.find((item) => item.id === tab)?.label}</h1><p>Manage JobConnect platform activity.</p></div><button className="admin-refresh" onClick={() => loadTab(tab)}><RefreshCw size={16}/> Refresh</button></div>
        {error && <div className="recruiter-error">{error}</div>}
        {loading ? <p>Loading...</p> : <>
          {tab === "overview" && stats && <div className="admin-stat-grid">{[["Total users", stats.users],["Job seekers",stats.jobseekers],["Recruiters",stats.recruiters],["Total jobs",stats.jobs],["Active jobs",stats.activeJobs],["Applications",stats.applications]].map(([label,value]) => <div className="admin-stat" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>}
          {tab === "users" && <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Account</th><th>Action</th></tr></thead><tbody>{users.map((item) => <tr key={item._id}><td>{item.name}</td><td>{item.email}</td><td>{item.role}</td><td>{item.isActive ? "Active" : "Inactive"}</td><td><button disabled={String(item._id) === String(user?.id)} onClick={() => toggleUser(item)}>{item.isActive ? "Deactivate" : "Activate"}</button></td></tr>)}</tbody></table></div>}
          {tab === "jobs" && <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Job</th><th>Company</th><th>Recruiter</th><th>Status</th><th>Action</th></tr></thead><tbody>{jobs.map((job) => <tr key={job._id}><td>{job.title}</td><td>{job.company}</td><td>{job.recruiter?.name || "Unknown"}</td><td>{job.status}</td><td><button className="danger" onClick={() => deleteJob(job._id)}>Remove</button></td></tr>)}</tbody></table></div>}
          {tab === "applications" && <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Candidate</th><th>Job</th><th>Company</th><th>Status</th><th>Applied</th></tr></thead><tbody>{applications.map((app) => <tr key={app._id}><td>{app.applicant?.name || "Unknown"}<small>{app.applicant?.email}</small></td><td>{app.job?.title || "Job removed"}</td><td>{app.job?.company || "—"}</td><td>{app.status}</td><td>{new Date(app.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}
        </>}
      </main>
    </div>
  </div>;
}
export default AdminDashboard;
