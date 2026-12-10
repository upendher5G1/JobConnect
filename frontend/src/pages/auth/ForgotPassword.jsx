
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Password reset UI working! Email functionality will be added later.");
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your registered email to request a password reset."
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email address</label>

          <div className="input-wrapper">
            <Mail size={18} />

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <button className="auth-submit" type="submit">
          Send Reset Link <ArrowRight size={18} />
        </button>

        <p className="auth-switch">
          Remember your password?
          <Link to="/login"> Back to login</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default ForgotPassword;
