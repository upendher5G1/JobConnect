import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import BrowseJobs from "./pages/auth/jobs/BrowseJobs";
import MyApplications from "./pages/auth/jobs/MyApplications";

import ProtectedRoute from "./components/auth/ProtectedRoute";

import JobseekerDashboard from "./pages/auth/dashborad/JobseekerDashboard";
import RecruiterDashboard from "./pages/auth/dashborad/RecruiterDashboard";
import JobseekerProfile from "./pages/auth/profile/JobseekerProfile";
import JobDetails from "./pages/auth/jobs/JobDetails";

import PostJob from "./pages/auth/recruiter/PostJob";
import ManageJobs from "./pages/auth/recruiter/ManageJobs";
import Applicants from "./pages/auth/recruiter/Applicants";
import AdminDashboard from "./pages/auth/admin/AdminDashboard";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Jobseeker Protected Route */}
          <Route element={<ProtectedRoute allowedRoles={["jobseeker"]} />}>
            <Route
              path="/jobseeker/dashboard"
              element={<JobseekerDashboard />}
            />

            {/* ADD PROFILE ROUTE HERE */}
            <Route
              path="/jobseeker/profile"
              element={<JobseekerProfile />}
            />

            <Route path="/jobs" element={<BrowseJobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route
              path="/jobseeker/applications"
              element={<MyApplications />}
            />
          </Route>

          {/* Recruiter Protected Route */}
          <Route element={<ProtectedRoute allowedRoles={["recruiter"]} />}>
            <Route
              path="/recruiter/dashboard"
              element={<RecruiterDashboard />}
            />
            <Route path="/recruiter/post-job" element={<PostJob />} />
            <Route path="/recruiter/my-jobs" element={<ManageJobs />} />
            <Route path="/recruiter/applicants/:jobId" element={<Applicants />} />
          </Route>

          {/* Admin protected routes */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;