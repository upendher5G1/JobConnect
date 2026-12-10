
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  PlusCircle,
  ClipboardList,
  Users,
  LogOut,
  LayoutDashboard,
  Building2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

function RecruiterDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const actions = [
    {
      icon: PlusCircle,
      title: "Post a Job",
      description: "Create and publish a new job opening.",
      path: "/recruiter/post-job",
    },
    {
      icon: Briefcase,
      title: "Manage Jobs",
      description: "Edit, update, or delete your job postings.",
      path: "/recruiter/my-jobs",
    },
    {
      icon: Users,
      title: "View Applicants",
      description: "Review candidates who applied for your jobs.",
      path: "/recruiter/my-jobs",
    },
  ];

  return (
    <div className="js-dashboard">
      <aside className="js-sidebar">
        <div className="js-brand">
          <div className="js-brand-icon">
            <Briefcase size={23} />
          </div>
          <span>JobConnect</span>
        </div>

        <div className="js-sidebar-label">RECRUITER MENU</div>

        <nav className="js-sidebar-nav">
          <button
            className="js-nav-item active"
            onClick={() => navigate("/recruiter/dashboard")}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            className="js-nav-item"
            onClick={() => navigate("/recruiter/post-job")}
          >
            <PlusCircle size={19} />
            Post a Job
          </button>

          <button
            className="js-nav-item"
            onClick={() => navigate("/recruiter/my-jobs")}
          >
            <Briefcase size={19} />
            Manage Jobs
          </button>
        </nav>

        <div className="js-sidebar-bottom">
          <div className="js-user-mini">
            <div className="js-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "R"}
            </div>
            <div>
              <strong>{user?.name || "Recruiter"}</strong>
              <small>Recruiter Account</small>
            </div>
          </div>

          <button className="js-logout" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="js-main">
        <header className="js-topbar">
          <div>
            <span className="js-topbar-label">RECRUITER PORTAL</span>
            <h2>Dashboard</h2>
          </div>
          <div className="js-topbar-user">
            <Building2 size={19} />
            <span>Recruiter</span>
          </div>
        </header>

        <div className="js-content">
          <section className="js-welcome">
            <div>
              <span className="js-welcome-tag">
                <Sparkles size={15} /> RECRUITER WORKSPACE
              </span>
              <h1>
                Welcome back, {user?.name || "Recruiter"}!
              </h1>
              <p>
                Find great talent, manage your job openings, and build your team.
              </p>
            </div>
            <div className="js-welcome-icon">
              <Users size={65} />
            </div>
          </section>

          <div className="js-section-heading">
            <div>
              <h2>Recruitment Overview</h2>
              <p>Your tools for managing the hiring process.</p>
            </div>
          </div>

          <section className="js-action-grid">
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <button
                  className="js-action-card"
                  key={action.title}
                  onClick={() => navigate(action.path)}
                >
                  <div className="js-action-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                  <span className="js-action-link">
                    Open <ArrowRight size={16} />
                  </span>
                </button>
              );
            })}
          </section>

          <section className="js-tip-card">
            <div className="js-tip-icon">
              <ClipboardList size={23} />
            </div>
            <div>
              <h3>Build your team with JobConnect</h3>
              <p>
                Keep your job descriptions clear and review applications
                regularly to find the right candidates.
              </p>
            </div>
          </section>

          <footer className="js-footer">
            © 2026 JobConnect. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default RecruiterDashboard;
