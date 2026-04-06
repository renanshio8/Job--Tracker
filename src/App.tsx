import { useState, useEffect } from "react";
import "./App.css";

type Job = {
  company: string;
  status: string;
};

const statusOptions = ["Applied", "Interview", "Offer", "Rejected"];

function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Applied");
  const [filter, setFilter] = useState("All");
  const [dark, setDark] = useState(false);

  // Load jobs
  useEffect(() => {
    const saved = localStorage.getItem("jobs");
    if (saved) setJobs(JSON.parse(saved));

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDark(true);
  }, []);

  // Save jobs
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const addJob = () => {
    if (!company.trim()) return;
    setJobs([...jobs, { company, status }]);
    setCompany("");
  };

  const deleteJob = (index: number) => {
    setJobs(jobs.filter((_, i) => i !== index));
  };

  const filteredJobs =
    filter === "All"
      ? jobs
      : jobs.filter((job) => job.status === filter);

  return (
    <div className={dark ? "container dark" : "container"}>
      <div className="card">
        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h1 className="title">Job Tracker</h1>

          <button onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        <p style={{ fontSize: "14px", marginBottom: "15px" }}>
          Track your applications like a pro 🚀
        </p>

        {/* INPUT */}
        <div className="input-group">
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter company"
          />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {statusOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <button className="add-btn" onClick={addJob}>
            Add
          </button>
        </div>

        {/* FILTER */}
        <div className="filters">
          {["All", ...statusOptions].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* LIST */}
        {filteredJobs.map((job, index) => (
          <div key={index} className="job">
            <span>{job.company}</span>

            <span className={`status ${job.status.toLowerCase()}`}>
              {job.status}
            </span>

            <button className="delete" onClick={() => deleteJob(index)}>
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;