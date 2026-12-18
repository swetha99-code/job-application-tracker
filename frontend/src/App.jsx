
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/jobs";

const initialForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  notes: ""
};

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [fetchError, setFetchError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);

  // Fetch all job applications
  const fetchJobs = async () => {
    setLoading(true);
    setFetchError("");

    try {
      const response = await axios.get(API);
      setJobs(response.data);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);

      setFetchError(
        error.response?.data?.message ||
        "Unable to load applications. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Add or Update application
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form);
        alert("Application updated successfully!");
      } else {
        await axios.post(API, form);
        alert("Application added successfully!");
      }

      resetForm();
      await fetchJobs();

    } catch (error) {
      console.error("Failed to save application:", error);

      alert(
        error.response?.data?.message ||
        (error.request
          ? "Cannot connect to server. Please check your connection."
          : "Unable to save application.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Load selected application into form
  const handleEdit = (job) => {
    setForm({
      company: job.company,
      role: job.role,
      location: job.location || "",
      jobType: job.jobType,
      status: job.status,
      notes: job.notes || ""
    });

    setEditingId(job._id);
    setShowForm(true);
  };

  // Delete application
  const handleDelete = async (id) => {
    if (deletingId) return;

    if (!window.confirm("Delete this application?")) return;

    setDeletingId(id);

    try {
      await axios.delete(`${API}/${id}`);
      alert("Application deleted successfully!");
      await fetchJobs();

    } catch (error) {
      console.error("Failed to delete application:", error);

      alert(
        error.response?.data?.message ||
        "Unable to delete application. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Search and filter applications
  const filteredJobs = jobs.filter((job) => {
    const searchMatch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      filter === "All" || job.status === filter;

    return searchMatch && statusMatch;
  });

  // Dashboard statistics
  const stats = [
    {
      label: "Total Applications",
      value: jobs.length
    },
    {
      label: "Applied",
      value: jobs.filter(j => j.status === "Applied").length
    },
    {
      label: "Interviews",
      value: jobs.filter(j => j.status === "Interview").length
    },
    {
      label: "Selected",
      value: jobs.filter(j => j.status === "Selected").length
    }
  ];

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>CareerTrack</h2>
        <p>JOB MANAGEMENT</p>
        <div className="nav active">Dashboard</div>
        <div className="nav">Applications</div>
      </aside>

      {/* Main Dashboard */}
      <main className="main">

        {/* Header */}
        <header className="header">
          <div>
            <h1>Job Application Tracker</h1>
            <p>Track your career journey in one place.</p>
          </div>

          <button
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setForm(initialForm);
                setEditingId(null);
                setShowForm(true);
              }
            }}
            disabled={isSubmitting}
          >
            {showForm ? "Close Form" : "+ Add Application"}
          </button>
        </header>

        {/* Dashboard Statistics */}
        <section className="stats">
          {stats.map((item) => (
            <div className="stat-card" key={item.label}>
              <p>{item.label}</p>
              <h2>{item.value}</h2>
            </div>
          ))}
        </section>

        {/* Add / Edit Form */}
        {showForm && (
          <form className="job-form" onSubmit={handleSubmit}>

            <h2>
              {editingId ? "Edit Application" : "Add New Application"}
            </h2>

            <input
              name="company"
              placeholder="Company name"
              value={form.company}
              onChange={handleChange}
              required
            />

            <input
              name="role"
              placeholder="Job role"
              value={form.role}
              onChange={handleChange}
              required
            />

            <input
              name="location"
              placeholder="Location"
              value={form.location}
              onChange={handleChange}
            />

            <select
              name="jobType"
              value={form.jobType}
              onChange={handleChange}
            >
              <option>Full-time</option>
              <option>Internship</option>
              <option>Part-time</option>
            </select>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>

            <textarea
              name="notes"
              placeholder="Notes"
              value={form.notes}
              onChange={handleChange}
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Saving..."
                : editingId
                  ? "Update Application"
                  : "Save Application"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              disabled={isSubmitting}
            >
              Cancel
            </button>

          </form>
        )}

        {/* Applications List */}
        <section className="applications">
          <h2>Recent Applications</h2>

          {/* Search and Filter */}
          <div className="filters">
            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Display Applications */}
          {loading ? (
            <p>Loading applications...</p>

          ) : fetchError ? (
            <div>
              <p>{fetchError}</p>
              <button onClick={fetchJobs}>Retry</button>
            </div>

          ) : filteredJobs.length === 0 ? (
            <p>No matching applications found.</p>

          ) : (
            filteredJobs.map((job) => (
              <div className="job-card" key={job._id}>

                <div>
                  <h3>{job.company}</h3>
                  <p>
                    {job.role} · {job.location}
                  </p>
                  <span className="status">
                    {job.status}
                  </span>
                </div>

                <div className="job-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(job)}
                    disabled={deletingId !== null}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete"
                    onClick={() => handleDelete(job._id)}
                    disabled={deletingId !== null}
                  >
                    {deletingId === job._id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>

              </div>
            ))
          )}
        </section>

      </main>
    </div>
  );
}

export default App;
