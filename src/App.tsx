import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

  // Load
  useEffect(() => {
    const saved = localStorage.getItem("jobs");
    if (saved) setJobs(JSON.parse(saved));
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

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

  const getStatusClass = (status: string) => {
    return status.toLowerCase();
  };

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="card"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="title">Job Tracker</h1>
<p style={{ fontSize: "14px", color: "#666", marginBottom: "15px" }}>
  Track your applications like a pro 🚀
</p>

        {/* INPUT */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter company name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {statusOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <motion.button
            className="add-btn"
            onClick={addJob}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
          >
            Add Job
          </motion.button>
        </div>

        {/* FILTERS */}
        <div className="filters">
          {["All", ...statusOptions].map((f) => (
            <motion.button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
            >
              {f}
            </motion.button>
          ))}
        </div>

        {/* JOB LIST */}
        <AnimatePresence>
          {filteredJobs.map((job, index) => (
            <motion.div
              key={index}
              className="job"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.3 }}
              layout
            >
              <span>{job.company}</span>

              <span className={`status ${getStatusClass(job.status)}`}>
                {job.status}
              </span>

              <motion.button
                className="delete"
                onClick={() => deleteJob(index)}
                whileTap={{ scale: 0.8 }}
                whileHover={{ scale: 1.1 }}
              >
                ✕
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredJobs.length === 0 && (
          <motion.p
            style={{ textAlign: "center", marginTop: "10px" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No jobs yet
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
}

export default App;