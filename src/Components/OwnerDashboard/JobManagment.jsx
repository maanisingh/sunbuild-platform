import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ProgressBar,
  Dropdown,
  Accordion,
  Badge,
  Modal,
  Form,
  Alert,
} from "react-bootstrap";
import { BsBuilding, BsPlus, BsGear, BsLightbulb, BsCalendar, BsCurrencyDollar, BsFileText, BsGraphUp } from "react-icons/bs";

const JobManagement = () => {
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
      progress: 45,
      budgetUsed: 382500,
      budgetTotal: 850000,
      deadline: "03/12/2025",
      status: "Planning",
    },
    {
      id: 3,
      title: "South Shore Estate - Phase 2",
      manager: "Sarah Johnson",
      client: "Chen Family",
      progress: 30,
      budgetUsed: 255000,
      budgetTotal: 850000,
      deadline: "03/12/2025",
      status: "Planning",
    },
  ]);

  const [showNewJobModal, setShowNewJobModal] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [showOrgMenu, setShowOrgMenu] = useState(false);
  const [selectedOrganization, setSelectedOrganization] = useState("Sunview Homes");
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  
  const [newJob, setNewJob] = useState({
    title: "",
    manager: "",
    client: "",
    budgetTotal: 0,
    deadline: "",
    status: "Planning",
  });

  const stats = [
    { label: "Active Projects", value: 18 },
    { label: "Completed", value: 105 },
    { label: "Upcoming Deadlines", value: 3 },
  ];

  const insights = [
    {
      type: "danger",
      title: "Quality Risk",
      desc: "Weather or conditions may impact concrete",
      action: "View Details",
      icon: <BsCalendar />,
      details: "Recent weather forecasts indicate potential rain in the next 5 days which could affect concrete pouring schedules. Consider rescheduling or preparing protective covers."
    },
    {
      type: "success",
      title: "Deposits",
      desc: "$245k in client deposits expected",
      action: "Process",
      icon: <BsCurrencyDollar />,
      details: "Three clients have pending deposits: Chen Family ($85k), Martinez Corp ($120k), and Thompson Ltd ($40k). All payments are due by the end of this week."
    },
    {
      type: "primary",
      title: "Documents",
      desc: "3 project applications require review",
      action: "Review",
      icon: <BsFileText />,
      details: "Building permits for South Shore Estate Phase 2, Westfield Renovation, and Northside Commercial Complex are pending review. Approvals expected within 7-10 business days."
    },
  ];

  const organizations = ["Sunview Homes", "Nova Estates", "Urban Developments", "Coastal Builders"];

  const handleCreateNewJob = () => {
    if (!newJob.title || !newJob.manager || !newJob.client || !newJob.budgetTotal || !newJob.deadline) {
      alert("Please fill in all fields");
      return;
    }

    const id = jobs.length + 1;
    const progress = 0;
    const budgetUsed = 0;

    setJobs([...jobs, {
      id,
      title: newJob.title,
      manager: newJob.manager,
      client: newJob.client,
      progress,
      budgetUsed,
      budgetTotal: newJob.budgetTotal,
      deadline: newJob.deadline,
      status: newJob.status,
    }]);

    setNewJob({
      title: "",
      manager: "",
      client: "",
      budgetTotal: 0,
      deadline: "",
      status: "Planning",
    });
    setShowNewJobModal(false);
    alert("New job created successfully!");
  };

  const handleConfigureJob = (job) => {
    setSelectedJob(job);
    setShowConfigModal(true);
  };

  const handleInsightAction = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  const handleUpdateJobStatus = (status) => {
    const updatedJobs = jobs.map(job => 
      job.id === selectedJob.id ? { ...job, status } : job
    );
    setJobs(updatedJobs);
    setShowConfigModal(false);
    alert(`Job status updated to ${status}`);
  };

  const handleNewProject = () => {
    setShowNewJobModal(true);
  };

  const handleScheduleView = () => {
    setShowScheduleModal(true);
  };

  const handleReports = () => {
    setShowReportsModal(true);
  };

  const handleBudgetOverview = () => {
    setShowBudgetModal(true);
  };

  return (
    <Container fluid className="p-4" style={{ background: "#f8f9fa" }}>
      {/* HEADER */}
      <Card
        className="p-3 d-flex flex-row align-items-center justify-content-between mb-4"
        style={{
          background: "#fffbeb",
          border: "1px solid #f3e8c9",
          borderRadius: "10px",
        }}
      >
        <div className="d-flex align-items-center gap-2">
          <div
            style={{
              background: "#a020f0",
              color: "#fff",
              borderRadius: "8px",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <BsBuilding />
          </div>
          <strong>Project Information Management</strong>
        </div>
        <div className="position-relative">
          <Button
            variant="light"
            className="border rounded-circle"
            style={{ width: 30, height: 30 }}
            onClick={() => setShowOrgMenu(!showOrgMenu)}
          >
            ⌄
          </Button>
          {showOrgMenu && (
            <div className="position-absolute end-0 mt-1 p-2 bg-white border rounded shadow-sm" style={{ zIndex: 10, minWidth: "150px" }}>
              {organizations.map(org => (
                <div 
                  key={org} 
                  className="py-1 px-2 cursor-pointer hover-bg-light"
                  onClick={() => {
                    setSelectedOrganization(org);
                    setShowOrgMenu(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {org}
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* JOB STATISTICS */}
      <Card className="p-3 mb-4 shadow-sm border-0">
        <h6 className="fw-semibold mb-3">Job Statistics</h6>
        <Row>
          {stats.map((s, i) => (
            <Col key={i} xs={12} sm={6} md={4} className="mb-2">
              <div className="d-flex justify-content-between text-muted small">
                <span>{s.label}</span>
                <strong>{s.value}</strong>
              </div>
            </Col>
          ))}
        </Row>
      </Card>

      {/* JOBS MANAGEMENT HEADER */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-3">
        <h6 className="m-0 fw-semibold">Jobs Management & Setup</h6>

        <div className="d-flex gap-2 align-items-center">
          <Dropdown>
            <Dropdown.Toggle
              variant="light"
              className="border rounded-3 fw-semibold"
            >
              {selectedOrganization}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {organizations.map(org => (
                <Dropdown.Item key={org} onClick={() => setSelectedOrganization(org)}>
                  {org}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>

          <Button
            variant="warning"
            className="fw-semibold"
            onClick={() => setShowNewJobModal(true)}
          >
            <BsPlus size={20} /> Create New Job
          </Button>
        </div>
      </div>

      {/* JOB CARDS */}
      {jobs.map((job) => (
        <Card key={job.id} className="p-3 mb-3 shadow-sm border-0 rounded-3">
          <Row className="align-items-center gy-3">
            <Col xs={12} md={6}>
              <h6 className="fw-semibold mb-1">{job.title}</h6>
              <div className="text-muted small">
                Project Manager: {job.manager}
              </div>
              <div className="text-muted small">Client: {job.client}</div>

              <div className="mt-3">
                <span className="fw-semibold small d-block mb-1">Progress</span>
                <ProgressBar
                  now={job.progress}
                  label={`${job.progress}%`}
                  variant="warning"
                  style={{ height: "8px" }}
                />
              </div>
            </Col>

            <Col xs={12} md={6}>
              <div className="d-flex flex-column flex-md-row justify-content-md-between align-items-md-center gap-3">
                <div className="text-center text-md-start small">
                  <div className="fw-semibold">Budget Utilization</div>
                  <div className="text-muted">
                    ${job.budgetUsed.toLocaleString()} / $                     {job.budgetTotal.toLocaleString()}
                  </div>
                  <div className="text-muted">{Math.round((job.budgetUsed / job.budgetTotal) * 100)}% Used</div>
                </div>

                <div className="text-center small">
                  <div className="fw-semibold">Deadline</div>
                  <div className="text-muted">{job.deadline}</div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <Badge
                    bg={
                      job.status === "IN PROGRESS"
                        ? "warning"
                        : job.status === "Planning"
                        ? "dark"
                        : "secondary"
                    }
                    text={job.status === "IN PROGRESS" ? "dark" : "light"}
                    className="text-uppercase px-3 py-2 small"
                  >
                    {job.status}
                  </Badge>
                  <Button
                    variant="light"
                    size="sm"
                    className="border rounded-3 d-flex align-items-center gap-1"
                    onClick={() => handleConfigureJob(job)}
                  >
                    <BsGear /> Configure
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </Card>
      ))}

      {/* JOB ACTIONS - CARD STYLE - MODIFIED TO MATCH IMAGE */}
      <Card className="p-3 mb-4 shadow-sm border-0">
        <h6 className="fw-semibold mb-3">Actions</h6>
        <div className="d-flex flex-column gap-3">
          <Card 
            className="p-3 border-0 shadow-sm" 
            style={{ cursor: "pointer" }}
            onClick={handleNewProject}
          >
            <div className="d-flex align-items-center">
              <div className="me-3">
                <BsPlus size={24} className="text-primary" />
              </div>
              <div>
                <h6 className="mb-0 fw-semibold">New Project</h6>
              </div>
            </div>
          </Card>
          
          <Card 
            className="p-3 border-0 shadow-sm" 
            style={{ cursor: "pointer" }}
            onClick={handleScheduleView}
          >
            <div className="d-flex align-items-center">
              <div className="me-3">
                <BsCalendar size={24} className="text-primary" />
              </div>
              <div>
                <h6 className="mb-0 fw-semibold">Schedule View</h6>
              </div>
            </div>
          </Card>
          
          <Card 
            className="p-3 border-0 shadow-sm" 
            style={{ cursor: "pointer" }}
            onClick={handleReports}
          >
            <div className="d-flex align-items-center">
              <div className="me-3">
                <BsFileText size={24} className="text-primary" />
              </div>
              <div>
                <h6 className="mb-0 fw-semibold">Reports</h6>
              </div>
            </div>
          </Card>
          
          <Card 
            className="p-3 border-0 shadow-sm" 
            style={{ cursor: "pointer" }}
            onClick={handleBudgetOverview}
          >
            <div className="d-flex align-items-center">
              <div className="me-3">
                <BsCurrencyDollar size={24} className="text-primary" />
              </div>
              <div>
                <h6 className="mb-0 fw-semibold">Budget Overview</h6>
              </div>
            </div>
          </Card>
        </div>
      </Card>

      {/* AI INSIGHTS */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center gap-2">
          <BsLightbulb className="text-primary" />
          <h6 className="m-0 fw-semibold">AI Insights & Recommendations</h6>
        </div>
        <a href="#" className="text-primary small fw-semibold text-decoration-none">
          View all
        </a>
      </div>

      <Row xs={1} md={3} className="g-3">
        {insights.map((ins, i) => (
          <Col key={i}>
            <Card
              className="p-3 shadow-sm border-0 rounded-3 d-flex flex-column justify-content-between h-100"
              onClick={() => handleInsightAction(ins)}
              style={{ cursor: "pointer" }}
            >
              <div className="d-flex align-items-center gap-2">
                <div className="text-primary">{ins.icon}</div>
                <Badge bg={ins.type} className="small opacity-75">
                  {ins.title}
                </Badge>
              </div>
              <div className="text-muted small mt-2">
                {ins.desc}
              </div>
              <div className="text-primary fw-semibold small mt-2">
                {ins.action}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* NEW JOB MODAL */}
      <Modal show={showNewJobModal} onHide={() => setShowNewJobModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Job</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Job Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter job title"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Project Manager</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter manager name"
                value={newJob.manager}
                onChange={(e) => setNewJob({ ...newJob, manager: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Client</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter client name"
                value={newJob.client}
                onChange={(e) => setNewJob({ ...newJob, client: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Total Budget</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter total budget"
                value={newJob.budgetTotal}
                onChange={(e) => setNewJob({ ...newJob, budgetTotal: parseFloat(e.target.value) || 0 })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Deadline</Form.Label>
              <Form.Control
                type="date"
                value={newJob.deadline}
                onChange={(e) => setNewJob({ ...newJob, deadline: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={newJob.status}
                onChange={(e) => setNewJob({ ...newJob, status: e.target.value })}
              >
                <option value="Planning">Planning</option>
                <option value="IN PROGRESS">In Progress</option>
                <option value="Completed">Completed</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowNewJobModal(false)}>
            Cancel
          </Button>
          <Button variant="warning" onClick={handleCreateNewJob}>
            Create Job
          </Button>
        </Modal.Footer>
      </Modal>

      {/* CONFIGURE JOB MODAL */}
      <Modal show={showConfigModal} onHide={() => setShowConfigModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Configure Job: {selectedJob?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Project Manager:</strong> {selectedJob?.manager}</p>
          <p><strong>Client:</strong> {selectedJob?.client}</p>
          <p><strong>Current Status:</strong> {selectedJob?.status}</p>
          <p><strong>Progress:</strong> {selectedJob?.progress}%</p>
          <p><strong>Budget Used:</strong> ${selectedJob?.budgetUsed?.toLocaleString()} / ${selectedJob?.budgetTotal?.toLocaleString()}</p>
          <p><strong>Deadline:</strong> {selectedJob?.deadline}</p>
          
          <hr />
          
          <h6 className="mb-3">Update Status</h6>
          <div className="d-grid gap-2">
            <Button 
              variant={selectedJob?.status === "Planning" ? "dark" : "outline-dark"} 
              onClick={() => handleUpdateJobStatus("Planning")}
            >
              Planning
            </Button>
            <Button 
              variant={selectedJob?.status === "IN PROGRESS" ? "warning" : "outline-warning"} 
              onClick={() => handleUpdateJobStatus("IN PROGRESS")}
            >
              In Progress
            </Button>
            <Button 
              variant="outline-secondary" 
              onClick={() => handleUpdateJobStatus("Completed")}
            >
              Completed
            </Button>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfigModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* SCHEDULE VIEW MODAL */}
      <Modal show={showScheduleModal} onHide={() => setShowScheduleModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Schedule View</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Manage your job schedules here.</p>
          <p>Here you can view and manage all project schedules, deadlines, and milestones.</p>
          <p>Features include:</p>
          <ul>
            <li>Calendar view of all projects</li>
            <li>Drag and drop scheduling</li>
            <li>Deadline alerts</li>
            <li>Resource allocation</li>
          </ul>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowScheduleModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => {
            alert("Schedule settings saved");
            setShowScheduleModal(false);
          }}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* REPORTS MODAL */}
      <Modal show={showReportsModal} onHide={() => setShowReportsModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Reports</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>View and export job performance reports.</p>
          <p>Available reports:</p>
          <ul>
            <li>Project Progress Report</li>
            <li>Budget Analysis</li>
            <li>Team Performance</li>
            <li>Client Satisfaction</li>
          </ul>
          <Form.Group className="mb-3">
            <Form.Label>Export Format</Form.Label>
            <Form.Select>
              <option>PDF</option>
              <option>Excel</option>
              <option>CSV</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowReportsModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => {
            alert("Report exported successfully");
            setShowReportsModal(false);
          }}>
            Export Report
          </Button>
        </Modal.Footer>
      </Modal>

      {/* BUDGET OVERVIEW MODAL */}
      <Modal show={showBudgetModal} onHide={() => setShowBudgetModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Budget Overview</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Track project budgets and financials.</p>
          <div className="mb-3">
            <h6>Overall Budget Status</h6>
            <div className="d-flex justify-content-between mb-2">
              <span>Total Budget:</span>
              <strong>$2,550,000</strong>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Used:</span>
              <strong>$1,190,000</strong>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Remaining:</span>
              <strong>$1,360,000</strong>
            </div>
            <ProgressBar now={47} label="47% Used" variant="warning" className="mt-2" />
          </div>
          <div className="mb-3">
            <h6>Recent Transactions</h6>
            <ul>
              <li>Materials purchase - $25,000</li>
              <li>Contractor payment - $15,000</li>
              <li>Equipment rental - $5,000</li>
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowBudgetModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => {
            alert("Budget details updated");
            setShowBudgetModal(false);
          }}>
            Update Budget
          </Button>
        </Modal.Footer>
      </Modal>

      {/* INSIGHT DETAILS MODAL */}
      <Modal show={showInsightModal} onHide={() => setShowInsightModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>{selectedInsight?.details}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => {
            alert(`${selectedInsight?.action} action completed`);
            setShowInsightModal(false);
          }}>
            {selectedInsight?.action}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default JobManagement;