import React, { useState } from "react";
import { Modal, Button, Form, Tabs, Tab, Table, Card, Alert, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./CeoJobs.css";

// Import react-pdf for PDF generation
import { Document, Page, Text, View, StyleSheet, PDFDownloadLink, Font } from '@react-pdf/renderer';

// Custom PDF Styles
const pdfStyles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#E4E4E4',
    padding: 30,
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    fontWeight: 'bold'
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold'
  },
  text: {
    fontSize: 12,
    marginBottom: 5
  }
});

// PDF Document Component
const JobReportPDF = ({ job }) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.title}>Project Report: {job.title}</Text>
        <Text style={pdfStyles.subtitle}>Project Details</Text>
        <Text style={pdfStyles.text}>Project Manager: {job.manager}</Text>
        <Text style={pdfStyles.text}>Client: {job.client}</Text>
        <Text style={pdfStyles.text}>Status: {job.status}</Text>
        <Text style={pdfStyles.text}>Progress: {job.progress}%</Text>
        <Text style={pdfStyles.text}>Budget Used: ${job.budgetUsed.toLocaleString()}</Text>
        <Text style={pdfStyles.text}>Total Budget: ${job.budgetTotal.toLocaleString()}</Text>
        <Text style={pdfStyles.text}>Deadline: {job.deadline}</Text>
      </View>
    </Page>
  </Document>
);

// Main Component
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

  // State for modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showConfigureModal, setShowConfigureModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [showInProgressModal, setShowInProgressModal] = useState(false);
  const [showPlanningModal, setShowPlanningModal] = useState(false);
  const [showNearCompletionModal, setShowNearCompletionModal] = useState(false);
  const [showInDesignModal, setShowInDesignModal] = useState(false);
  const [showAllInsightsModal, setShowAllInsightsModal] = useState(false);
  
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  
  const [formData, setFormData] = useState({
    title: "",
    manager: "",
    client: "",
    budgetTotal: "",
    deadline: "",
    status: "Planning",
  });

  const [configData, setConfigData] = useState({
    notifications: true,
    autoReports: false,
    teamAccess: 'full',
    budgetAlerts: true,
    deadlineAlerts: true,
    clientUpdates: 'weekly'
  });

  const handleOpenModal = (type, item = null) => {
    if (type === "insight") {
      setSelectedInsight(item);
      setShowInsightModal(true);
      return;
    }
    
    setSelectedJob(item);
    setSelectedInsight(item);
    
    if (type === "create") {
      setShowCreateModal(true);
    } else if (type === "download") {
      setShowDownloadModal(true);
    } else if (type === "configure") {
      setShowConfigureModal(true);
    } else if (type === "inProgress") {
      setShowInProgressModal(true);
    } else if (type === "planning") {
      setShowPlanningModal(true);
    } else if (type === "nearCompletion") {
      setShowNearCompletionModal(true);
    } else if (type === "inDesign") {
      setShowInDesignModal(true);
    } else if (type === "allInsights") {
      setShowAllInsightsModal(true);
    }
  };

  const handleCloseModal = (type) => {
    if (type === "create") {
      setShowCreateModal(false);
    } else if (type === "download") {
      setShowDownloadModal(false);
    } else if (type === "configure") {
      setShowConfigureModal(false);
    } else if (type === "insight") {
      setShowInsightModal(false);
    } else if (type === "inProgress") {
      setShowInProgressModal(false);
    } else if (type === "planning") {
      setShowPlanningModal(false);
    } else if (type === "nearCompletion") {
      setShowNearCompletionModal(false);
    } else if (type === "inDesign") {
      setShowInDesignModal(false);
    } else if (type === "allInsights") {
      setShowAllInsightsModal(false);
    }
    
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

  const handleConfigChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfigData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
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
    handleCloseModal("create");
  };

  const handleSaveConfig = () => {
    alert(`Configuration saved for ${selectedJob?.title || 'project'}`);
    handleCloseModal("configure");
  };

  // Handle insight button click from All Insights modal
  const handleInsightClick = (insight) => {
    // First close the All Insights modal
    setShowAllInsightsModal(false);
    
    // Then set the selected insight and open the Insight modal
    setSelectedInsight(insight);
    
    // Use setTimeout to ensure the first modal is closed before opening the second
    setTimeout(() => {
      setShowInsightModal(true);
    }, 100);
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
                    job.status === "IN PROGRESS" ? "status-progress" : 
                    job.status === "Planning" ? "status-planning" :
                    job.status === "NEAR COMPLETION" ? "status-near-completion" :
                    job.status === "IN DESIGN" ? "status-in-design" : ""
                  }`}
                  onClick={() => {
                    if (job.status === "IN PROGRESS") handleOpenModal("inProgress", job);
                    else if (job.status === "Planning") handleOpenModal("planning", job);
                    else if (job.status === "NEAR COMPLETION") handleOpenModal("nearCompletion", job);
                    else if (job.status === "IN DESIGN") handleOpenModal("inDesign", job);
                  }}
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
          <button className="btn-view-all" onClick={() => handleOpenModal("allInsights")}>
            View All
          </button>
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

      {/* Create Job Modal */}
      <Modal show={showCreateModal} onHide={() => handleCloseModal("create")} centered>
        <Modal.Header closeButton>
          <Modal.Title>Create New Job</Modal.Title>
        </Modal.Header>
        <Modal.Body>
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
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("create")}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSaveJob}>
            Save Job
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Download Report Modal */}
      <Modal show={showDownloadModal} onHide={() => handleCloseModal("download")} centered>
        <Modal.Header closeButton>
          <Modal.Title>Download Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedJob && (
            <div>
              <p>Download report for <b>{selectedJob.title}</b></p>
              <div className="d-flex justify-content-center">
                <PDFDownloadLink 
                  document={<JobReportPDF job={selectedJob} />} 
                  fileName={`${selectedJob.title.replace(/\s+/g, '_')}_Report.pdf`}
                  className="btn btn-primary"
                >
                  {({ loading }) => (loading ? 'Preparing document...' : 'Download PDF')}
                </PDFDownloadLink>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("download")}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Configure Project Modal */}
      <Modal show={showConfigureModal} onHide={() => handleCloseModal("configure")} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Configure Project: {selectedJob?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Tabs defaultActiveKey="general" id="config-tabs">
            <Tab eventKey="general" title="General Settings">
              <Form className="mt-3">
                <Form.Group className="mb-3">
                  <Form.Check 
                    type="checkbox" 
                    id="notifications"
                    name="notifications"
                    label="Enable notifications" 
                    checked={configData.notifications}
                    onChange={handleConfigChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Check 
                    type="checkbox" 
                    id="autoReports"
                    name="autoReports"
                    label="Generate automatic reports" 
                    checked={configData.autoReports}
                    onChange={handleConfigChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Team Access Level</Form.Label>
                  <Form.Select 
                    name="teamAccess"
                    value={configData.teamAccess}
                    onChange={handleConfigChange}
                  >
                    <option value="full">Full Access</option>
                    <option value="limited">Limited Access</option>
                    <option value="read-only">Read Only</option>
                  </Form.Select>
                </Form.Group>
              </Form>
            </Tab>
            <Tab eventKey="alerts" title="Alerts & Notifications">
              <Form className="mt-3">
                <Form.Group className="mb-3">
                  <Form.Check 
                    type="checkbox" 
                    id="budgetAlerts"
                    name="budgetAlerts"
                    label="Budget threshold alerts" 
                    checked={configData.budgetAlerts}
                    onChange={handleConfigChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Check 
                    type="checkbox" 
                    id="deadlineAlerts"
                    name="deadlineAlerts"
                    label="Deadline reminders" 
                    checked={configData.deadlineAlerts}
                    onChange={handleConfigChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Client Update Frequency</Form.Label>
                  <Form.Select 
                    name="clientUpdates"
                    value={configData.clientUpdates}
                    onChange={handleConfigChange}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="biweekly">Bi-weekly</option>
                    <option value="monthly">Monthly</option>
                  </Form.Select>
                </Form.Group>
              </Form>
            </Tab>
            <Tab eventKey="advanced" title="Advanced">
              <Form className="mt-3">
                <Form.Group className="mb-3">
                  <Form.Label>Project Code</Form.Label>
                  <Form.Control type="text" defaultValue={`PRJ-${selectedJob?.id}-2023`} readOnly />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>API Key</Form.Label>
                  <Form.Control type="text" defaultValue="sk-1234567890abcdef" readOnly />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Integration Status</Form.Label>
                  <Form.Control type="text" defaultValue="Connected to ERP System" readOnly />
                </Form.Group>
              </Form>
            </Tab>
          </Tabs>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("configure")}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveConfig}>
            Save Configuration
          </Button>
        </Modal.Footer>
      </Modal>

      {/* In Progress Modal */}
      <Modal show={showInProgressModal} onHide={() => handleCloseModal("inProgress")} centered>
        <Modal.Header closeButton>
          <Modal.Title>In Progress Projects</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedJob && (
            <div>
              <h5>{selectedJob.title}</h5>
              <p><strong>Project Manager:</strong> {selectedJob.manager}</p>
              <p><strong>Client:</strong> {selectedJob.client}</p>
              <p><strong>Progress:</strong> {selectedJob.progress}%</p>
              <div className="progress mb-3">
                <div 
                  className="progress-bar" 
                  role="progressbar" 
                  style={{ width: `${selectedJob.progress}%` }}
                  aria-valuenow={selectedJob.progress} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                >
                  {selectedJob.progress}%
                </div>
              </div>
              <p><strong>Budget Used:</strong> ${selectedJob.budgetUsed.toLocaleString()} / ${selectedJob.budgetTotal.toLocaleString()}</p>
              <p><strong>Deadline:</strong> {selectedJob.deadline}</p>
              
              <div className="mt-4">
                <h6>Recent Activities</h6>
                <Alert variant="info">
                  <p><strong>2023-06-15:</strong> Project milestone completed - Foundation work finished.</p>
                </Alert>
                <Alert variant="success">
                  <p><strong>2023-06-10:</strong> Budget approved for next phase.</p>
                </Alert>
                <Alert variant="warning">
                  <p><strong>2023-06-05:</strong> Weather delay reported - 2 days delay expected.</p>
                </Alert>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("inProgress")}>
            Close
          </Button>
          <Button variant="primary">Update Progress</Button>
        </Modal.Footer>
      </Modal>

      {/* Planning Modal */}
      <Modal show={showPlanningModal} onHide={() => handleCloseModal("planning")} centered>
        <Modal.Header closeButton>
          <Modal.Title>Planning Projects</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedJob && (
            <div>
              <h5>{selectedJob.title}</h5>
              <p><strong>Project Manager:</strong> {selectedJob.manager}</p>
              <p><strong>Client:</strong> {selectedJob.client}</p>
              <p><strong>Status:</strong> {selectedJob.status}</p>
              
              <div className="mt-4">
                <h6>Planning Details</h6>
                <Table striped bordered hover>
                  <tbody>
                    <tr>
                      <td><strong>Planning Start Date</strong></td>
                      <td>01/07/2023</td>
                    </tr>
                    <tr>
                      <td><strong>Expected Completion</strong></td>
                      <td>15/08/2023</td>
                    </tr>
                    <tr>
                      <td><strong>Resources Allocated</strong></td>
                      <td>5 Team Members</td>
                    </tr>
                    <tr>
                      <td><strong>Budget Approved</strong></td>
                      <td>${selectedJob.budgetTotal.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
              
              <div className="mt-4">
                <h6>Planning Tasks</h6>
                <ul>
                  <li>Site survey and analysis</li>
                  <li>Architectural design finalization</li>
                  <li>Permit application submission</li>
                  <li>Resource allocation</li>
                </ul>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("planning")}>
            Close
          </Button>
          <Button variant="primary">Start Project</Button>
        </Modal.Footer>
      </Modal>

      {/* Near Completion Modal */}
      <Modal show={showNearCompletionModal} onHide={() => handleCloseModal("nearCompletion")} centered>
        <Modal.Header closeButton>
          <Modal.Title>Near Completion Projects</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedJob && (
            <div>
              <h5>{selectedJob.title}</h5>
              <p><strong>Project Manager:</strong> {selectedJob.manager}</p>
              <p><strong>Client:</strong> {selectedJob.client}</p>
              <p><strong>Progress:</strong> {selectedJob.progress}%</p>
              <div className="progress mb-3">
                <div 
                  className="progress-bar bg-warning" 
                  role="progressbar" 
                  style={{ width: `${selectedJob.progress}%` }}
                  aria-valuenow={selectedJob.progress} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                >
                  {selectedJob.progress}%
                </div>
              </div>
              <p><strong>Budget Used:</strong> ${selectedJob.budgetUsed.toLocaleString()} / ${selectedJob.budgetTotal.toLocaleString()}</p>
              <p><strong>Deadline:</strong> {selectedJob.deadline}</p>
              
              <div className="mt-4">
                <h6>Final Tasks</h6>
                <ul>
                  <li>Final inspection</li>
                  <li>Documentation completion</li>
                  <li>Client walkthrough</li>
                  <li>Handover preparation</li>
                </ul>
              </div>
              
              <Alert variant="warning" className="mt-3">
                <p><strong>Note:</strong> This project is nearing completion. Please ensure all final tasks are completed before the deadline.</p>
              </Alert>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("nearCompletion")}>
            Close
          </Button>
          <Button variant="success">Mark as Completed</Button>
        </Modal.Footer>
      </Modal>

      {/* In Design Modal */}
      <Modal show={showInDesignModal} onHide={() => handleCloseModal("inDesign")} centered>
        <Modal.Header closeButton>
          <Modal.Title>In Design Projects</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedJob && (
            <div>
              <h5>{selectedJob.title}</h5>
              <p><strong>Project Manager:</strong> {selectedJob.manager}</p>
              <p><strong>Client:</strong> {selectedJob.client}</p>
              <p><strong>Status:</strong> {selectedJob.status}</p>
              
              <div className="mt-4">
                <h6>Design Progress</h6>
                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>Architectural Design</span>
                    <span>75%</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" role="progressbar" style={{ width: '75%' }}></div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>Structural Design</span>
                    <span>50%</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" role="progressbar" style={{ width: '50%' }}></div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>MEP Design</span>
                    <span>30%</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" role="progressbar" style={{ width: '30%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4">
                <h6>Design Team</h6>
                <ul>
                  <li>Lead Architect: John Smith</li>
                  <li>Structural Engineer: Sarah Williams</li>
                  <li>MEP Engineer: Michael Johnson</li>
                  <li>Interior Designer: Emily Davis</li>
                </ul>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("inDesign")}>
            Close
          </Button>
          <Button variant="primary">Review Designs</Button>
        </Modal.Footer>
      </Modal>

      {/* All Insights Modal - Fixed */}
      <Modal show={showAllInsightsModal} onHide={() => handleCloseModal("allInsights")} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>All AI Insights & Recommendations</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            {aiInsights.map((insight, index) => (
              <Col md={4} key={index} className="mb-3">
                <Card className={`h-100 border-${insight.color}`}>
                  <Card.Header className={`bg-${insight.color} text-white`}>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <span className="me-2">{insight.icon}</span>
                        <span>{insight.type}</span>
                      </div>
                      <span>{insight.level}</span>
                    </div>
                  </Card.Header>
                  <Card.Body>
                    <p>{insight.description}</p>
                    <Button 
                      variant={`outline-${insight.color}`} 
                      className="w-100"
                      onClick={() => handleInsightClick(insight)}
                    >
                      {insight.action}
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("allInsights")}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Insight Details Modal - Fixed */}
      <Modal show={showInsightModal} onHide={() => handleCloseModal("insight")} centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.type}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInsight && (
            <div>
              <div className="d-flex align-items-center mb-3">
                <span className="me-2 fs-4">{selectedInsight.icon}</span>
                <span className={`badge bg-${selectedInsight.color} fs-6`}>{selectedInsight.level}</span>
              </div>
              <p>{selectedInsight.description}</p>
              <div className="mt-4">
                <h5>Recommended Actions:</h5>
                <ul>
                  <li>Review project timeline and adjust if necessary</li>
                  <li>Consult with relevant stakeholders</li>
                  <li>Document any changes made</li>
                </ul>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal("insight")}>
            Close
          </Button>
          <Button variant="primary">
            {selectedInsight?.action}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CeoJobs;