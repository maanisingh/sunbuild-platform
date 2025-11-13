import React, { useState } from "react";
import {
  Container,
  Table,
  Button,
  Row,
  Col,
  Card,
  Badge,
  Modal,
  Form,
} from "react-bootstrap";
import { FaCheckCircle, FaMinusCircle, FaFileAlt, FaDollarSign, FaExclamationTriangle } from "react-icons/fa";
import { BsLightbulb } from "react-icons/bs";
import { MdOutlineCalendarToday, MdArrowForwardIos, MdArrowBackIos } from 'react-icons/md';

// Create the CSS file if it doesn't exist
try {
  require('./Permissions.css');
} catch (e) {
  console.error('Permissions.css not found. Please create this file in the same directory as Permissions.jsx');
}

function Permissions() {
  const roles = [
    "Admin",
    "Project manager",
    "Sales Manager",
    "Bookkeeper",
    "Subcontractor",
    "Client",
    "CEO",
  ];

  // State for permissions matrix
  const [permissions, setPermissions] = useState([
    {
      module: "User Management",
      access: [true, false, true, false, false, true],
    },
    {
      module: "Financial Report",
      access: [true, true, true, false, false, true],
    },
    {
      module: "Project Creation",
      access: [true, true, false, false, false, true],
    },
    {
      module: "Schedule Management",
      access: [true, true, false, true, true, true],
    },
    {
      module: "Client Communication",
      access: [true, false, true, true, true, true],
    },
  ]);

  // State for modals
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(null);

  const insightsData = [
    {
      id: 1,
      icon: <FaExclamationTriangle className="text-danger" />,
      title: "Quality Risk",
      level: "HIGH",
      levelColor: "danger",
      description: "Weather conditions may impact concrete",
      action: "View Details",
      details: "Heavy rain is expected in the next 48 hours. It is strongly recommended to postpone concrete pouring to prevent structural integrity damage and ensure project quality standards are met."
    },
    {
      id: 2,
      icon: <FaDollarSign className="text-success" />,
      title: "Deposits",
      level: "MEDIUM",
      levelColor: "success",
      description: "$245k in client deposits expected",
      action: "Process",
      details: "Customer deposits from Oceanview Condos and Lakeside Retail Park are awaiting processing. Processing these funds will update the project's financial status and unlock the next phase of funding."
    },
    {
      id: 3,
      icon: <FaFileAlt className="text-primary" />,
      title: "Documents",
      level: "NEW",
      levelColor: "primary",
      description: "3 permit applications require review",
      action: "Review",
      details: "There are three new permit applications pending review: 1) Area C electrical permit, 2) Area D plumbing permit, 3) Area A final inspection. Please review and approve or request changes."
    },
  ];

  // Event handlers
  const handleConfigure = () => {
    setShowConfigModal(true);
  };

  const handleSaveConfiguration = () => {
    alert("Permissions configuration saved successfully!");
    setShowConfigModal(false);
  };

  const handleTogglePermission = (moduleIndex, roleIndex) => {
    const updatedPermissions = [...permissions];
    updatedPermissions[moduleIndex].access[roleIndex] = !updatedPermissions[moduleIndex].access[roleIndex];
    setPermissions(updatedPermissions);
  };

  const handleInsightClick = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  const handleInsightAction = () => {
    alert(`Action '${selectedInsight?.action}' completed!`);
    setShowInsightModal(false);
  };

  return (
    <Container className="py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h5 className="fw-semibold m-0">Permissions Matrix & Role Management</h5>
        <Button
          variant="warning"
          className="fw-semibold px-4 py-1 shadow-sm"
          onClick={handleConfigure}
        >
          Configure
        </Button>
      </div>

      {/* Permissions Table */}
      <div className="table-responsive permissions-table">
        <Table bordered hover className="align-middle text-center">
          <thead className="table-light">
            <tr>
              <th className="text-start">Module</th>
              {roles.map((role, index) => (
                <th key={index}>{role}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissions.map((perm, i) => (
              <tr key={i}>
                <td className="text-start fw-medium">{perm.module}</td>
                {perm.access.map((allowed, j) => (
                  <td key={j}>
                    <div 
                      className="permission-checkbox"
                      onClick={() => handleTogglePermission(i, j)}
                    >
                      {allowed ? (
                        <FaCheckCircle className="text-success fs-5" />
                      ) : (
                        <FaMinusCircle className="text-muted fs-5" />
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* AI Insights & Recommendations */}
      <div className="mt-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center gap-2">
            <BsLightbulb className="text-primary fs-5" />
            <h6 className="fw-semibold mb-0">AI Insights & Recommendations</h6>
          </div>
          <a
            href="#"
            className="text-primary text-decoration-none small fw-semibold"
          >
            View All
          </a>
        </div>

        <Row xs={1} md={2} lg={3} className="g-3">
          {insightsData.map((insight) => (
            <Col key={insight.id}>
              <Card className="p-3 shadow-sm border-0 rounded-3 d-flex flex-row align-items-center justify-content-between h-100 insights-card">
                {/* Left: Icon + Title */}
                <div className="d-flex align-items-center gap-3 flex-wrap">
                  <div className="fs-5">{insight.icon}</div>
                  <div className="d-flex align-items-center gap-2 flex-wrap">
                    <strong>{insight.title}</strong>
                    <Badge
                      bg={insight.levelColor}
                      className="opacity-75 text-uppercase small"
                    >
                      {insight.level}
                    </Badge>
                  </div>
                </div>

                {/* Middle: Description */}
                <div className="text-muted flex-grow-1 mx-3 small">
                  {insight.description}
                </div>

                {/* Right: Action */}
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleInsightClick(insight)}
                >
                  {insight.action}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Configure Modal */}
      <Modal show={showConfigModal} onHide={() => setShowConfigModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Configure Permissions</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Here you can configure the default permissions for each role.</p>
          <p>Click on the checkboxes in the table to toggle permissions for specific roles.</p>
          <p>When you're done, click "Save Configuration" to apply your changes.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfigModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveConfiguration}>
            Save Configuration
          </Button>
        </Modal.Footer>
      </Modal>

      {/* AI Insight Details Modal */}
      <Modal show={showInsightModal} onHide={() => setShowInsightModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInsight && (
            <>
              <p><strong>Level:</strong> <Badge bg={selectedInsight.levelColor}>{selectedInsight.level}</Badge></p>
              <p><strong>Description:</strong> {selectedInsight.description}</p>
              <p><strong>Details:</strong> {selectedInsight.details}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={handleInsightAction}
          >
            {selectedInsight?.action}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Permissions;