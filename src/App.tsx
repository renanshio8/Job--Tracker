import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

type Job = {
  company: string;
  status: string;
};

function App() {
  const [job, setJob] = useState("");
  const [status, setStatus] = useState("Applied");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filter, setFilter] = useState("All");

  const isFirstLoad = useRef(true);

  // LOAD
  useEffect(() => {
    const saved = localStorage.getItem("jobs");
    if (saved) {
      setJobs(JSON.parse(saved));
    }
  }, []);

  // SAVE
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = () => {
    if (!job.trim()) return;

    setJobs([...jobs, { company: job, status }]);
    setJob("");
    setStatus("Applied");
  };

  const deleteJob = (index: number) => {
    setJobs(jobs.filter((_, i) => i !== index));
  };

  const filteredJobs =
    filter === "All"
      ? jobs
      : jobs.filter((j) => j.status === filter);

  return (
    <div className="container">
      <h1>My Job Tracker 🔥</h1>

      <div className="input-row">
        <input
          value={job}
          onChange={(e) => setJob(e.target.value)}
          placeholder="Enter company name"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button onClick={addJob}>Add Job</button>
      </div>

      {/* FILTERS */}
      <div className="filters">
        {["All", "Applied", "Interview", "Offer", "Rejected"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "active" : ""}
          >
            {f}
          </button>
        ))}
      </div>

      {/* LIST WITH ANIMATION */}
      <div className="list">
        <AnimatePresence>
          {filteredJobs.map((j, index) => (
            <motion.div
              key={index}
              className="job-card"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
              layout
            >
              <span className="company">{j.company}</span>

              <span className={`status ${j.status.toLowerCase()}`}>
                {j.status}
              </span>

              <button
                className="delete"
                onClick={() => deleteJob(index)}
              >
                ❌
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;