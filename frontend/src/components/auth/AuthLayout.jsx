
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-page">
      <header className="auth-navbar">
        <Link to="/" className="auth-brand">
          <span className="auth-brand-icon">
            <BriefcaseBusiness size={22} />
          </span>
          JobConnect<span className="auth-dot">.</span>
        </Link>

        <Link to="/" className="back-home">
          Back to home <ArrowUpRight size={16} />
        </Link>
      </header>

      <main className="auth-container">
        <section className="auth-intro">
          <span className="auth-eyebrow">
            YOUR CAREER. YOUR FUTURE.
          </span>

          <h1>
            Discover opportunities.
            <span> Build your future.</span>
          </h1>

          <p>
            Connect with leading companies, discover exciting
            opportunities and take the next step in your career.
          </p>

          <div className="auth-feature">
            <span>✦</span>
            <div>
              <strong>One platform. Endless opportunities.</strong>
              <small>Your next career chapter starts here.</small>
            </div>
          </div>

          <div className="auth-decoration">
            <BriefcaseBusiness size={90} strokeWidth={0.8} />
          </div>
        </section>

        <section className="auth-form-wrapper">
          <div className="auth-form-card">
            <div className="auth-heading">
              <span className="auth-eyebrow">WELCOME TO JOBCONNECT</span>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>

            {children}
          </div>
        </section>
      </main>

      <footer className="auth-footer">
        © 2026 JobConnect. All rights reserved.
      </footer>
    </div>
  );
}

export default AuthLayout;
