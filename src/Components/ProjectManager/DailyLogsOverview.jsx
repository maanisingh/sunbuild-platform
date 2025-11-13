import React, { useState } from "react";
import DashboardStats from "./DashboardStats";
import { Camera, Edit3, AlertTriangle, Send, X, Plus, Check, AlertCircle } from "lucide-react";
import { Button, Card, Container, Row, Col, Badge, Modal, Form, Alert, Image } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaClipboardList, FaFileAlt, FaCalendarCheck, FaCheckCircle, FaClock, FaUsers, FaPlus, FaComment, FaEye, FaExclamationTriangle, FaDollarSign, FaFolder, FaChevronDown, FaInfoCircle } from 'react-icons/fa';

const DailyLogsOverview = () => {
  // State for modals
  const [showCreateLog, setShowCreateLog] = useState(false);
  const [showPhotos, setShowPhotos] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  
  // State for forms
  const [logForm, setLogForm] = useState({
    project: "",
    date: "",
    time: "",
    crew: "",
    activities: "",
    issues: "",
    photos: []
  });
  
  const [editForm, setEditForm] = useState({
    project: "",
    date: "",
    time: "",
    crew: "",
    activities: "",
    issues: ""
  });
  
  const [shareForm, setShareForm] = useState({
    email: "",
    message: ""
  });
  
  // State for selected log
  const [selectedLog, setSelectedLog] = useState(null);
  
  // Mock photos data
  const mockPhotos = [
    { id: 1, url: "https://picsum.photos/seed/photo1/400/300.jpg", caption: "Framing progress" },
    { id: 2, url: "https://picsum.photos/seed/photo2/400/300.jpg", caption: "Electrical setup" },
    { id: 3, url: "https://picsum.photos/seed/photo3/400/300.jpg", caption: "Lumber delivery" }
  ];
  
  // Mock logs data
  const logs = [
    {
      id: 1,
      project: "South Shore Estates",
      date: "2024-01-13",
      time: "Time",
      crew: "Framing Crew A",
      author: "Mike Chen",
      photoCount: 12,
      activities: [
        "Completed framing on units 12-14",
        "Started electrical rough-in prep",
        "Delivered lumber for next phase"
      ],
      issues: "Minor delay on electrical delivery"
    },
    {
      id: 2,
      project: "Lakefront Custom",
      date: "2024-01-12",
      time: "Overcast, 8°C",
      crew: "Foundation Crew",
      author: "Sarah Johnson",
      photoCount: 8,
      activities: [
        "Poured foundation walls",
        "Installed vapor barrier",
        "Backfilled north side"
      ],
      issues: ""
    }
  ];
  
  // Handle form inputs
  const handleLogFormChange = (e) => {
    const { name, value } = e.target;
    setLogForm(prev => ({ ...prev, [name]: value }));
  };
  
  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };
  
  const handleShareFormChange = (e) => {
    const { name, value } = e.target;
    setShareForm(prev => ({ ...prev, [name]: value }));
  };
  
  // Handle button clicks
  const handleCreateLog = () => {
    setShowCreateLog(true);
  };
  
  const handleViewPhotos = (logId) => {
    setSelectedLog(logId);
    setShowPhotos(true);
  };
  
  const handleEdit = (logId) => {
    const log = logs.find(l => l.id === logId);
    if (log) {
      setEditForm({
        project: log.project,
        date: log.date,
        time: log.time,
        crew: log.crew,
        activities: log.activities.join("\n"),
        issues: log.issues
      });
    }
    setSelectedLog(logId);
    setShowEdit(true);
  };
  
  const handleShare = (logId) => {
    setSelectedLog(logId);
    setShowShare(true);
  };
  
  // Handle form submissions
  const handleCreateLogSubmit = (e) => {
    e.preventDefault();
    console.log("Creating log:", logForm);
    setSuccessMessage("Log entry created successfully!");
    setShowSuccess(true);
    setShowCreateLog(false);
    // Reset form
    setLogForm({
      project: "",
      date: "",
      time: "",
      crew: "",
      activities: "",
      issues: "",
      photos: []
    });
  };
  
  const handleEditSubmit = (e) => {
    e.preventDefault();
    console.log("Editing log:", selectedLog, editForm);
    setSuccessMessage("Log updated successfully!");
    setShowSuccess(true);
    setShowEdit(false);
  };
  
  const handleShareSubmit = (e) => {
    e.preventDefault();
    console.log("Sharing log:", selectedLog, shareForm);
    setSuccessMessage(`Report shared successfully to ${shareForm.email}!`);
    setShowSuccess(true);
    setShowShare(false);
    // Reset form
    setShareForm({
      email: "",
      message: ""
    });
  };
  
  return (
    <div>
      <DashboardStats />
      <Container fluid className="py-4 bg-light min-vh-100">
        {/* -------- CARD 1 -------- */}
        <div className="mb-5">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4 gap-3">
            <h1 className="fw-semibold text-dark fs-4 fs-sm-3 mb-0">
              Daily Logs Overview
            </h1>
            <Button
              variant="warning"
              className="text-white fw-medium py-2 px-4 d-flex align-items-center justify-content-center gap-2"
              onClick={handleCreateLog}
            >
              <span className="fw-bold fs-5">+</span> Create Log Entry
            </Button>
          </div>

          <Card className="shadow-sm border rounded-4 p-4">
            <Row className="gy-3">
              <Col sm={8}>
                <h5 className="fw-semibold text-dark mb-1">
                  South Shore Estates
                </h5>
                <p className="text-secondary small mb-1">2024-01-13 • Time</p>
                <Badge
                  bg="light"
                  text="dark"
                  className="border fw-medium small px-2 py-1"
                >
                  Framing Crew A
                </Badge>
              </Col>
              <Col sm={4} className="text-sm-end">
                <p className="text-secondary small mb-1">
                  By <span className="fw-medium">Mike Chen</span>
                </p>
                <p className="fw-semibold text-dark mb-0">12 Photos</p>
              </Col>
            </Row>

            <div className="mt-3">
              <h6 className="fw-semibold text-dark mb-2">Activities :</h6>
              <ul className="text-secondary small mb-0 ps-3">
                <li>Completed framing on units 12-14</li>
                <li>Started electrical rough-in prep</li>
                <li>Delivered lumber for next phase</li>
              </ul>
            </div>

            <div className="mt-3">
              <h6 className="fw-semibold text-danger mb-1">Issues:</h6>
              <p className="small text-warning d-flex align-items-center gap-2 mb-0">
                <AlertTriangle size={16} className="text-warning" />
                Minor delay on electrical delivery
              </p>
            </div>

            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mt-4 gap-3">
              <div className="d-flex flex-column flex-sm-row gap-2 w-100 w-sm-auto">
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                  onClick={() => handleViewPhotos(1)}
                >
                  <Camera size={16} /> View Photos
                </Button>
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                  onClick={() => handleEdit(1)}
                >
                  <Edit3 size={16} /> Edit
                </Button>
              </div>

              <Button
                variant="warning"
                className="text-white fw-medium d-flex align-items-center justify-content-center gap-2 px-4"
                onClick={() => handleShare(1)}
              >
                <Send size={16} /> Share Report
              </Button>
            </div>
          </Card>
        </div>

        {/* -------- CARD 2 -------- */}
        <div>
          {/* <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4 gap-3">
           
            <Button
              variant="warning"
              className="text-white fw-medium py-2 px-4 d-flex align-items-center justify-content-center gap-2"
              onClick={handleCreateLog}
            >
              <span className="fw-bold fs-5">+</span> Create Log Entry
            </Button>
          </div> */}

          <Card className="shadow-sm border rounded-4 p-4">
            <Row className="gy-3">
              <Col sm={8}>
                <h5 className="fw-semibold text-dark mb-1">Lakefront Custom</h5>
                <p className="text-secondary small mb-1">
                  2024-01-12 • Overcast, 8°C
                </p>
                <Badge
                  bg="light"
                  text="dark"
                  className="border fw-medium small px-2 py-1"
                >
                  Foundation Crew
                </Badge>
              </Col>
              <Col sm={4} className="text-sm-end">
                <p className="text-secondary small mb-1">
                  By <span className="fw-medium">Sarah Johnson</span>
                </p>
                <p className="fw-semibold text-dark mb-0">8 Photos</p>
              </Col>
            </Row>

            <div className="mt-3">
              <h6 className="fw-semibold text-dark mb-2">Activities :</h6>
              <ul className="text-secondary small mb-0 ps-3">
                <li>Poured foundation walls</li>
                <li>Installed vapor barrier</li>
                <li>Backfilled north side</li>
              </ul>
            </div>

            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mt-4 gap-3">
              <div className="d-flex flex-column flex-sm-row gap-2 w-100 w-sm-auto">
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                  onClick={() => handleViewPhotos(2)}
                >
                  <Camera size={16} /> View Photos
                </Button>
                <Button
                  variant="light"
                  className="border d-flex align-items-center justify-content-center gap-2 text-secondary fw-medium px-4"
                  onClick={() => handleEdit(2)}
                >
                  <Edit3 size={16} /> Edit
                </Button>
              </div>

              <Button
                variant="warning"
                className="text-white fw-medium d-flex align-items-center justify-content-center gap-2 px-4"
                onClick={() => handleShare(2)}
              >
                <Send size={16} /> Share Report
              </Button>
            </div>
          </Card>
        </div>

        {/* AI Insights & Recommendations Section */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
                marginTop: '1rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaInfoCircle style={{ color: '#2196F3', fontSize: '16px' }} />
                  <h6 style={{ margin: 0, fontWeight: '600', fontSize: '14px' }}>AI Insights & Recommendations</h6>
                </div>
                <Button variant="link" onClick={() => setShowViewAll(true)} style={{
                  color: '#2196F3',
                  padding: 0,
                  fontSize: '12px',
                  textDecoration: 'none'
                }}>
                  View All
                </Button>
              </div>
        
              <Row className="g-3">
                {[
                  {
                    icon: <FaExclamationTriangle size={16} color="#FF5722" />,
                    title: "Quality Risk",
                    status: "HIGH",
                    description: "Weather conditions may impact concrete",
                    action: "View Details",
                    bgColor: "#FFEBEE",
                    onClick: () => setShowQualityRisk(true)
                  },
                  {
                    icon: <FaDollarSign size={16} color="#4CAF50" />,
                    title: "Deposits",
                    status: "MEDIUM",
                    description: "$245k in client deposits expected",
                    action: "Process",
                    bgColor: "#E8F5E9",
                    onClick: () => setShowDeposits(true)
                  },
                  {
                    icon: <FaFolder size={16} color="#2196F3" />,
                    title: "Documents",
                    status: "NEW",
                    description: "3 permit applications require",
                    action: "Review",
                    bgColor: "#E3F2FD",
                    onClick: () => setShowDocuments(true)
                  }
                ].map((item, index) => (
                  <Col key={index} xs={12} sm={6} md={4}>
                    <Card style={{
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      padding: '12px',
                      backgroundColor: item.bgColor,
                      height: '100%'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        {item.icon}
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>{item.title}</span>
                        <Badge bg="danger" style={{
                          fontSize: '10px',
                          padding: '2px 6px',
                          marginLeft: '4px'
                        }}>
                          {item.status}
                        </Badge>
                      </div>
                      <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                        {item.description}
                      </div>
                      <Button variant="link" onClick={item.onClick} style={{
                        color: '#2196F3',
                        padding: 0,
                        fontSize: '12px',
                        textDecoration: 'none'
                      }}>
                        {item.action}
                      </Button>
                    </Card>
                  </Col>
                ))}
              </Row>
      </Container>

      {/* Create Log Modal */}
      <Modal show={showCreateLog} onHide={() => setShowCreateLog(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Log Entry</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleCreateLogSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Project</Form.Label>
                  <Form.Control
                    type="text"
                    name="project"
                    value={logForm.project}
                    onChange={handleLogFormChange}
                    placeholder="Enter project name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="date"
                    value={logForm.date}
                    onChange={handleLogFormChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Time</Form.Label>
                  <Form.Control
                    type="text"
                    name="time"
                    value={logForm.time}
                    onChange={handleLogFormChange}
                    placeholder="e.g., 2:30 PM"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Crew</Form.Label>
              <Form.Control
                type="text"
                name="crew"
                value={logForm.crew}
                onChange={handleLogFormChange}
                placeholder="Enter crew name"
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Activities</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="activities"
                value={logForm.activities}
                onChange={handleLogFormChange}
                placeholder="List activities (one per line)"
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Issues (if any)</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="issues"
                value={logForm.issues}
                onChange={handleLogFormChange}
                placeholder="Describe any issues"
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Photos</Form.Label>
              <Form.Control
                type="file"
                multiple
                accept="image/*"
              />
              <Form.Text className="text-muted">
                You can upload multiple photos at once
              </Form.Text>
            </Form.Group>
            
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowCreateLog(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Create Log
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>

      {/* View Photos Modal */}
      <Modal show={showPhotos} onHide={() => setShowPhotos(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Project Photos</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="g-3">
            {mockPhotos.map(photo => (
              <Col md={4} key={photo.id}>
                <div className="position-relative">
                  <Image src={photo.url} alt={photo.caption} fluid rounded />
                  <div className="mt-2">
                    <p className="small mb-0">{photo.caption}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPhotos(false)}>
            Close
          </Button>
          <Button variant="primary">
            Download All
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Log Modal */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Log Entry</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleEditSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Project</Form.Label>
                  <Form.Control
                    type="text"
                    name="project"
                    value={editForm.project}
                    onChange={handleEditFormChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="date"
                    value={editForm.date}
                    onChange={handleEditFormChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Time</Form.Label>
                  <Form.Control
                    type="text"
                    name="time"
                    value={editForm.time}
                    onChange={handleEditFormChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-3">
              <Form.Label>Crew</Form.Label>
              <Form.Control
                type="text"
                name="crew"
                value={editForm.crew}
                onChange={handleEditFormChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Activities</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="activities"
                value={editForm.activities}
                onChange={handleEditFormChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Issues (if any)</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="issues"
                value={editForm.issues}
                onChange={handleEditFormChange}
              />
            </Form.Group>
            
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowEdit(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Save Changes
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Share Report Modal */}
      <Modal show={showShare} onHide={() => setShowShare(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Share Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleShareSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Recipient Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={shareForm.email}
                onChange={handleShareFormChange}
                placeholder="Enter email address"
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Message (optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="message"
                value={shareForm.message}
                onChange={handleShareFormChange}
                placeholder="Add a message to the recipient"
              />
            </Form.Group>
            
            <Form.Check
              type="checkbox"
              id="includePhotos"
              label="Include photos in the report"
              className="mb-3"
              defaultChecked
            />
            
            <Form.Check
              type="checkbox"
              id="includeActivities"
              label="Include activities"
              className="mb-3"
              defaultChecked
            />
            
            <Form.Check
              type="checkbox"
              id="includeIssues"
              label="Include issues"
              className="mb-3"
              defaultChecked
            />
            
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowShare(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Share Report
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Success Alert */}
      <Alert
        show={showSuccess}
        variant="success"
        className="position-fixed top-0 start-50 translate-middle-x mt-3"
        style={{ zIndex: 9999 }}
        onClose={() => setShowSuccess(false)}
        dismissible
      >
        <div className="d-flex align-items-center">
          <Check size={20} className="me-2" />
          <div>{successMessage}</div>
        </div>
      </Alert>
    </div>
  );
};

export default DailyLogsOverview;