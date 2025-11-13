import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./CeoJobs.css";

const CeoJobs = () => {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "South Shore Estate - Phase 2",
      manager: "Sarah Johnson",
      client: "Chen Family",
      progress: 65,
      budgetUsed: 552500,
      budgetTotal: 850000,
      deadline: "03/12/2025",
      status: "IN PROGRESS",
    },
    {
      id: 2,
      title: "South Shore Estate - Phase 2",
      manager: "Sarah Johnson",
      client: "Chen Family",
      progress: 65,
      budgetUsed: 552500,
      budgetTotal: 850000,
      deadline: "03/12/2025",
      status: "Planning",
    },
    {
      id: 3,
      title: "South Shore Estate - Phase 2",
      manager: "Sarah Johnson",
      client: "Chen Family",
      progress: 65,
      budgetUsed: 552500,
      budgetTotal: 850000,
      deadline: "03/12/2025",
      status: "IN PROGRESS",
    },
    {
      id: 4,
      title: "Green Valley Apartments",
      manager: "Michael Roberts",
      client: "UrbanBuild Co.",
      progress: 90,
      budgetUsed: 720000,
      budgetTotal: 800000,
      deadline: "25/11/2025",
      status: "NEAR COMPLETION",
    },
    {
      id: 5,
      title: "Sunset Villas - Block A",
      manager: "Emily Davis",
      client: "Henderson Group",
      progress: 35,
      budgetUsed: 210000,
      budgetTotal: 600000,
      deadline: "15/01/2026",
      status: "IN DESIGN",
    },
  ]);

  const jobStats = {
    activeProjects: 18,
    completed: 105,
    inPlanning: 3,
    upcomingDeadlines: 8,
  };

  const aiInsights = [
    {
      type: "Quality Risk",
      level: "HIGH",
      description: "Weather conditions may impact concrete",
      action: "View Details",
      icon: "⚠️",
      color: "danger",
    },
    {
      type: "Deposits",
      level: "MEDIUM",
      description: "$245k in client deposits expected",
      action: "Process",
      icon: "💰",
      color: "success",
    },
    {
      type: "Documents",
      level: "NEW",
      description: "3 permit applications require review",
      action: "Review",
      icon: "📄",
      color: "primary",
    },
  ];

  // ---------- Modal Logic ----------
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(""); // 'create', 'download', 'configure', etc.
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    manager: "",
    client: "",
    budgetTotal: "",
    deadline: "",
    status: "Planning",
  });

  const handleOpenModal = (type, job = null) => {
    setModalType(type);
    setSelectedJob(job);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({
      title: "",
      manager: "",
      client: "",
      budgetTotal: "",
      deadline: "",
      status: "Planning",
    });
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveJob = () => {
    if (!formData.title || !formData.manager || !formData.client) {
      alert("Please fill all required fields");
      return;
    }

    const newJob = {
      id: jobs.length + 1,
      ...formData,
      progress: 0,
      budgetUsed: 0,
    };

    setJobs([...jobs, newJob]);
    handleCloseModal();
  };

  return (
    <div className="ceo-jobs-container">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <div className="header-icon">
            <i className="bi bi-building"></i>
          </div>
          <h1 className="header-title">Organization Management</h1>
        </div>
        <i className="bi bi-chevron-down header-chevron"></i>
      </div>

      {/* Job Statistics */}
      <div className="job-statistics">
        <h2 className="section-title">Job Statistics</h2>
        <div className="stats-list">
          <div className="stat-row d-flex justify-content-between align-items-center">
            <span className="stat-label">Active Projects</span>
            <span className="stat-value text-end">{jobStats.activeProjects}</span>
          </div>
          <div className="stat-row d-flex justify-content-between align-items-center">
            <span className="stat-label">Completed</span>
            <span className="stat-value text-end">{jobStats.completed}</span>
          </div>
          <div className="stat-row d-flex justify-content-between align-items-center">
            <span className="stat-label">In Planning</span>
            <span className="stat-value text-end">{jobStats.inPlanning}</span>
          </div>
          <div className="stat-row d-flex justify-content-between align-items-center">
            <span className="stat-label">Upcoming Deadlines</span>
            <span className="stat-value text-end">{jobStats.upcomingDeadlines}</span>
          </div>
        </div>
      </div>

      {/* Jobs Management Section */}
      <div className="jobs-management-section">
        <div className="section-header">
          <h2 className="section-title">Jobs Management & Setup</h2>
          <button className="btn-create-job" onClick={() => handleOpenModal("create")}>
            <i className="bi bi-plus-lg"></i> Create New Job
          </button>
        </div>

        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <div className="job-info">
                <h3 className="job-title">{job.title}</h3>
                <p className="job-detail">Project Manager: {job.manager}</p>
                <p className="job-detail">Client: {job.client}</p>
              </div>
              <div className="job-actions">
                <button className="btn-download" onClick={() => handleOpenModal("download", job)}>
                  Download Report
                </button>
                <button
                  className={`btn-status ${
                    job.status === "IN PROGRESS" ? "status-progress" : "status-planning"
                  }`}
                >
                  {job.status}
                </button>
                <button className="btn-configure" onClick={() => handleOpenModal("configure", job)}>
                  <i className="bi bi-gear"></i> Configure
                </button>
              </div>
            </div>

            <div className="job-metrics">
              <div className="metric-item progress-metric">
                <label className="metric-label">Progress</label>
                <div className="progress-bar-container">
                  <div className="progress-bar-custom">
                    <div className="progress-fill" style={{ width: `${job.progress}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="metric-item">
                <label className="metric-label">Budget Utilization</label>
                <p className="metric-value">
                  ${job.budgetUsed.toLocaleString()} / ${job.budgetTotal.toLocaleString()}
                </p>
              </div>

              <div className="metric-item">
                <label className="metric-label">Deadline</label>
                <p className="metric-value">{job.deadline}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights Section */}
      <div className="ai-insights-section">
        <div className="insights-header">
          <div className="insights-title">
            <i className="bi bi-lightbulb"></i>
            <h2>AI Insights & Recommendations</h2>
          </div>
          <button className="btn-view-all">View All</button>
        </div>

        <div className="insights-grid">
          {aiInsights.map((insight, index) => (
            <div key={index} className={`insight-card insight-${insight.color}`}>
              <div className="insight-header">
                <div className="insight-type">
                  <span className="insight-icon">{insight.icon}</span>
                  <span className="insight-name">{insight.type}</span>
                </div>
                <span className={`insight-level level-${insight.color}`}>{insight.level}</span>
              </div>
              <p className="insight-description">{insight.description}</p>
              <button
                className="btn-insight-action"
                onClick={() => handleOpenModal("insight", insight)}
              >
                {insight.action}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 🔹 Modal Section */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {modalType === "create"
              ? "Create New Job"
              : modalType === "download"
              ? "Download Report"
              : modalType === "configure"
              ? "Configure Project"
              : "Details"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {modalType === "create" && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Project Title</Form.Label>
                <Form.Control
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  placeholder="Enter project title"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Project Manager</Form.Label>
                <Form.Control
                  name="manager"
                  value={formData.manager}
                  onChange={handleFormChange}
                  placeholder="Enter manager name"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Client</Form.Label>
                <Form.Control
                  name="client"
                  value={formData.client}
                  onChange={handleFormChange}
                  placeholder="Enter client name"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Budget Total ($)</Form.Label>
                <Form.Control
                  name="budgetTotal"
                  value={formData.budgetTotal}
                  onChange={handleFormChange}
                  type="number"
                  placeholder="Enter total budget"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Deadline</Form.Label>
                <Form.Control
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleFormChange}
                  type="date"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select name="status" value={formData.status} onChange={handleFormChange}>
                  <option>Planning</option>
                  <option>IN DESIGN</option>
                  <option>IN PROGRESS</option>
                  <option>NEAR COMPLETION</option>
                  <option>COMPLETED</option>
                </Form.Select>
              </Form.Group>
            </Form>
          )}

          {modalType === "download" && selectedJob && (
            <p>
              Report for <b>{selectedJob.title}</b> downloaded successfully ✅
            </p>
          )}

          {modalType === "configure" && selectedJob && (
            <p>
              Configure settings for <b>{selectedJob.title}</b> here.
            </p>
          )}

          {modalType === "insight" && selectedJob && (
            <p>{selectedJob.description}</p>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          {modalType === "create" && (
            <Button variant="primary" onClick={handleSaveJob}>
              Save Job
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CeoJobs;
