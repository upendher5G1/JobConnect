
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  UserRound,
  Search,
  LogOut,
  FileText,
  LayoutDashboard,
  ArrowRight,
  Sparkles
} from "lucide-react";

function JobseekerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const actions = [
    {
      title: "Browse Jobs",
      description: "Explore available jobs and find opportunities that match your skills.",
      icon: Search,
      color: "green",
      path: "/jobs",
      button: "Explore Jobs"
    },
    {
      title: "My Profile",
      description: "Update your personal details, skills and professional information.",
      icon: UserRound,
      color: "blue",
      path: "/jobseeker/profile",
      button: "Edit Profile"
    },
    {
      title: "Find Opportunities",
      description: "Discover new career opportunities and take the next step.",
      icon: Briefcase,
      color: "purple",
      path: "/jobs",
      button: "Find Jobs"
    },
    {
      title: "My Applications",
      description: "Track the jobs you have applied for and check application status.",
      icon: FileText,
      color: "orange",
      path: "/jobseeker/applications",
      button: "View Applications"
    }
  ];

  return (
    <div className="js-dashboard">

      {/* Sidebar */}
      <aside className="js-sidebar">
        <div className="js-brand">
          <div className="js-brand-icon">
            <Briefcase size={22} />
          </div>
          <h2>JobConnect<span>.</span></h2>
        </div>

        <p className="js-menu-label">MAIN MENU</p>

        <nav className="js-sidebar-nav">
          <button
            className="js-nav-item active"
            onClick={() => navigate("/jobseeker/dashboard")}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            className="js-nav-item"
            onClick={() => navigate("/jobs")}
          >
            <Search size={19} />
            Browse Jobs
          </button>

          <button
            className="js-nav-item"
            onClick={() => navigate("/jobseeker/profile")}
          >
            <UserRound size={19} />
            My Profile
          </button>

          <button
            className="js-nav-item"
            onClick={() => navigate("/jobseeker/applications")}
          >
            <FileText size={19} />
            My Applications
          </button>
        </nav>

        <div className="js-sidebar-bottom">
          <div className="js-user-mini">
            <div className="js-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "J"}
            </div>
            <div>
              <strong>{user?.name || "Job Seeker"}</strong>
              <span>Job Seeker</span>
            </div>
          </div>

          <button className="js-logout" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="js-main">

        <header className="js-topbar">
          <div>
            <span className="js-breadcrumb">Pages / Dashboard</span>
            <h3>Job Seeker Dashboard</h3>
          </div>

          <div className="js-topbar-user">
            <div className="js-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "J"}
            </div>
            <span>{user?.name || "Job Seeker"}</span>
          </div>
        </header>

        <section className="js-content">

          {/* Welcome Banner */}
          <div className="js-welcome">
            <div>
              <span className="js-welcome-label">
                <Sparkles size={15} /> YOUR CAREER JOURNEY
              </span>

              <h1>Welcome back, {user?.name || "Job Seeker"}!</h1>

              <p>
                Find your next opportunity, manage your profile
                and keep track of your job applications.
              </p>

              <button onClick={() => navigate("/jobs")}>
                Explore Jobs <ArrowRight size={17} />
              </button>
            </div>

            <div className="js-welcome-graphic">
              <Briefcase size={100} strokeWidth={1.2} />
            </div>
          </div>

          {/* Dashboard Actions */}
          <div className="js-section-heading">
            <div>
              <h2>What would you like to do?</h2>
              <p>Choose an option to continue.</p>
            </div>
          </div>

          <div className="js-action-grid">
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <div className="js-action-card" key={action.title}>
                  <div className={`js-action-icon ${action.color}`}>
                    <Icon size={25} />
                  </div>

                  <h3>{action.title}</h3>
                  <p>{action.description}</p>

                  <button onClick={() => navigate(action.path)}>
                    {action.button}
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bottom Information */}
          <div className="js-tip-card">
            <div className="js-tip-icon">
              <Sparkles size={22} />
            </div>
            <div>
              <h3>Make your profile stand out!</h3>
              <p>
                Keep your skills, education and experience updated
                to help recruiters understand your profile.
              </p>
            </div>
            <button onClick={() => navigate("/jobseeker/profile")}>
              Update Profile
            </button>
          </div>

          <footer className="js-footer">
            © 2026 JobConnect. All rights reserved.
          </footer>

        </section>
      </main>
    </div>
  );
}

export default JobseekerDashboard;
