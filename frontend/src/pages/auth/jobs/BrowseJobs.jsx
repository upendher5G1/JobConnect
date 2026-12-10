import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Search, MapPin, Briefcase, Clock } from "lucide-react";
import API from "../../../api/axios";

function BrowseJobs() {
    const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async (filters = {}) => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/jobs", {
        params: filters,
      });

      setJobs(response.data.jobs || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    fetchJobs({
      search,
      location,
      jobType,
      experienceLevel,
    });
  };

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("");
    setExperienceLevel("");
    fetchJobs();
  };

  return (
    <div className="browse-jobs-page">

      <header className="browse-header">
        <h2>JobConnect<span>.</span></h2>
        <p>Find your next opportunity</p>
      </header>

      <main className="browse-container">

        <div className="browse-heading">
          <span className="section-label">CAREER OPPORTUNITIES</span>
          <h1>Find Your Dream Job</h1>
          <p>Discover opportunities that match your skills and goals.</p>
        </div>

        <form className="job-search-form" onSubmit={handleSearch}>

          <div className="job-search-field">
            <Search size={19} />
            <input
              type="text"
              placeholder="Job title, company or skills"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="job-search-field">
            <MapPin size={19} />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <button type="submit">
            <Search size={17} />
            Search Jobs
          </button>

        </form>

        <div className="browse-content">

          <aside className="job-filters">

            <div className="filter-heading">
              <h3>Filters</h3>
              <button type="button" onClick={clearFilters}>
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <label>Job Type</label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
              >
                <option value="">All Job Types</option>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Experience Level</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
              >
                <option value="">All Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="Entry Level">Entry Level</option>
                <option value="1-3 Years">1-3 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5+ Years">5+ Years</option>
              </select>
            </div>

            <button
              className="apply-filters"
              type="button"
              onClick={handleSearch}
            >
              Apply Filters
            </button>

          </aside>

          <section className="job-results">

            <div className="job-results-heading">
              <h2>Available Jobs</h2>
              <span>{jobs.length} jobs found</span>
            </div>

            {loading && <p>Loading jobs...</p>}

            {error && <p className="jobs-error">{error}</p>}

            {!loading && !error && jobs.length === 0 && (
              <div className="no-jobs">
                <Briefcase size={35} />
                <h3>No jobs found</h3>
                <p>Try changing your search or filters.</p>
              </div>
            )}

            {!loading && !error && jobs.map((job) => (
              <article className="job-listing-card" key={job._id}>

                <div className="job-card-top">
                  <div className="company-placeholder">
                    <Briefcase size={24} />
                  </div>

                  <div className="job-card-title">
                    <h3>{job.title}</h3>
                    <p>{job.company}</p>
                  </div>
                </div>

                <div className="job-meta">
                  <span>
                    <MapPin size={15} />
                    {job.location}
                  </span>

                  <span>
                    <Briefcase size={15} />
                    {job.jobType}
                  </span>

                  <span>
                    <Clock size={15} />
                    {job.experienceLevel}
                  </span>
                </div>

                <p className="job-description">
                  {job.description}
                </p>

                <div className="job-skills">
                  {(job.skills || []).map((skill, index) => (
                    <span key={`${job._id}-${index}`}>
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="job-card-bottom">
                    <strong>{job.salary || "Salary not disclosed"}</strong>

                    <span>{new Date(job.createdAt).toLocaleDateString()}</span>

                    <button type="button" onClick={() => navigate(`/jobs/${job._id}`)}>View Details</button>
                </div>

              </article>
            ))}

          </section>

        </div>
      </main>
    </div>
  );
}

export default BrowseJobs;
