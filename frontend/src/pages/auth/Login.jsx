import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye, EyeOff, Mail, Lock, ArrowRight
} from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import API from "../../api/axios";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "jobseeker"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
        role: formData.role
      });

      const { token, user } = response.data;

      // Store token and user details for this browser session
      login(token, user);

      setSuccess("Login successful!");

      // Temporary destination until dashboards are created
      setTimeout(() => {
        navigate(
          user.role === "admin"
            ? "/admin/dashboard"
            : user.role === "recruiter"
              ? "/recruiter/dashboard"
              : "/jobseeker/dashboard"
        );
      }, 1000);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Enter your details to access your account."
    >
      <form className="auth-form" onSubmit={handleSubmit}>

        {error && (
          <p style={{ color: "red", marginBottom: "12px" }}>
            {error}
          </p>
        )}

        {success && (
          <p style={{ color: "green", marginBottom: "12px" }}>
            {success}
          </p>
        )}

        <div className="form-group">
          <label>Login as</label>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="jobseeker">Job Seeker</option>
            <option value="recruiter">Recruiter</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="form-group">
          <label>Email address</label>

          <div className="input-wrapper">
            <Mail size={18} />

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <div className="password-label">
            <label>Password</label>

            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          <div className="input-wrapper">
            <Lock size={18} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="auth-submit"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
          {!loading && <ArrowRight size={18} />}
        </button>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Create account</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Login;