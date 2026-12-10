import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import API from "../../../api/axios";
import { Save, User, MapPin, Briefcase } from "lucide-react";

function JobseekerProfile() {
  const { token } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    headline: "",
    bio: "",
    skills: "",
    portfolio: "",
    linkedin: "",
    github: ""
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const profile = response.data.profile;

        setFormData({
          name: profile.name || "",
          phone: profile.phone || "",
          location: profile.location || "",
          headline: profile.headline || "",
          bio: profile.bio || "",
          skills: (profile.skills || []).join(", "),
          portfolio: profile.portfolio || "",
          linkedin: profile.linkedin || "",
          github: profile.github || ""
        });

      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your profile."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      setError("Please log in to view your profile.");
      setLoading(false);
    }
  }, [token]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      setSaving(true);

      const updatedProfile = {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      };

      delete updatedProfile.confirmPassword;

      const response = await API.put(
        "/users/profile",
        updatedProfile,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(response.data.message);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <div className="profile-page">
      <header className="profile-topbar">
        <h2>JobConnect<span>.</span></h2>
        <span>Job Seeker Profile</span>
      </header>

      <main className="profile-container">

        <div className="profile-heading">
          <div>
            <span className="section-label">MY ACCOUNT</span>
            <h1>My Profile</h1>
            <p>Manage your personal and professional information.</p>
          </div>
          <div className="profile-icon">
            <User size={30} />
          </div>
        </div>

        {error && <div className="profile-error">{error}</div>}
        {message && <div className="profile-success">{message}</div>}

        <form onSubmit={handleSubmit}>

          <section className="profile-card">
            <h2><User size={19} /> Personal Information</h2>

            <div className="profile-grid">

              <div className="profile-field">
                <label>Full Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="profile-field full-width">
                <label>Location</label>
                <div className="profile-input-icon">
                  <MapPin size={17} />
                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                  />
                </div>
              </div>

            </div>
          </section>

          <section className="profile-card">
            <h2><Briefcase size={19} /> Professional Information</h2>

            <div className="profile-grid">

              <div className="profile-field full-width">
                <label>Professional Headline</label>
                <input
                  name="headline"
                  value={formData.headline}
                  onChange={handleChange}
                  placeholder="Example: Python Full Stack Developer"
                />
              </div>

              <div className="profile-field full-width">
                <label>Professional Summary</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Write something about yourself..."
                  rows={5}
                />
              </div>

              <div className="profile-field full-width">
                <label>Skills</label>
                <input
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="Python, Django, React, MongoDB"
                />
                <small>Separate each skill with a comma.</small>
              </div>

            </div>
          </section>

          <section className="profile-card">
            <h2>Professional Links</h2>

            <div className="profile-grid">

              <div className="profile-field full-width">
                <label>Portfolio URL</label>
                <input
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="https://yourportfolio.com"
                />
              </div>

              <div className="profile-field">
                <label>LinkedIn URL</label>
                <input
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                  placeholder="LinkedIn profile URL"
                />
              </div>

              <div className="profile-field">
                <label>GitHub URL</label>
                <input
                  name="github"
                  value={formData.github}
                  onChange={handleChange}
                  placeholder="GitHub profile URL"
                />
              </div>

            </div>
          </section>

          <button
            type="submit"
            className="profile-save"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </form>
      </main>
    </div>
  );
}

export default JobseekerProfile;
