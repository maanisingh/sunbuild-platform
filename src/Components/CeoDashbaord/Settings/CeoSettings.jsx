import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./CeoSettings.css";

const CeoSettings = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [detailData, setDetailData] = useState({});

  const handleShow = (title) => {
    setModalTitle(title);
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);
  const handleDetailClose = () => setShowDetailModal(false);

  const handleDetailShow = (data) => {
    setDetailData(data);
    setShowDetailModal(true);
  };

  return (
    <div className="container-fluid py-4 settings-dashboard">
      <div className="row">
        {/* Left Section - Internal Users and Roles */}
        <div className="col-lg-6 mb-4">
          <h5 className="fw-bold mb-3">Internal Users and Roles</h5>

          {[
            { title: "Email Notifications", desc: "System-wide email settings", btn: "Configure" },
            { title: "WhatsApp Integration", desc: "Business messaging setup", btn: "Setup" },
            { title: "QuickBooks Integration", desc: "Accounting system sync", btn: "Setup" },
            { title: "File Storage", desc: "Documents and photo storage", btn: "Manage" },
          ].map((item, index) => (
            <div
              key={index}
              className="card-box p-3 mb-3 d-flex justify-content-between align-items-center"
            >
              <div>
                <h6 className="fw-semibold mb-1">{item.title}</h6>
                <p className="text-muted mb-0">{item.desc}</p>
              </div>
              <button
                className="btn btn-warning fw-semibold"
                onClick={() => handleShow(item.title)}
              >
                {item.btn}
              </button>
            </div>
          ))}
        </div>

        {/* Right Section - Security Settings */}
        <div className="col-lg-6 mb-4">
          <h5 className="fw-bold mb-3">Security Settings</h5>

          <div className="card-box p-3 mb-3 d-flex justify-content-between align-items-center">
            <div>
              <h6 className="fw-semibold mb-1">Two-Factor Authentication</h6>
              <p className="text-muted mb-0">Enhanced security for all users</p>
            </div>
            <span className="badge bg-purple px-3 py-2 fw-semibold">Enabled</span>
          </div>

          {[
            { title: "Password Policy", desc: "Minimum Requirements" },
            { title: "Fiscal Year", desc: "Reports based on Fiscal Year" },
          ].map((item, index) => (
            <div
              key={index}
              className="card-box p-3 mb-3 d-flex justify-content-between align-items-center"
            >
              <div>
                <h6 className="fw-semibold mb-1">{item.title}</h6>
                <p className="text-muted mb-0">{item.desc}</p>
              </div>
              <button
                className="btn btn-warning fw-semibold"
                onClick={() => handleShow(item.title)}
              >
                Edit
              </button>
            </div>
          ))}

          <div className="card-box p-3 mb-3 d-flex justify-content-between align-items-center">
            <div>
              <h6 className="fw-semibold mb-1">Session Timeout</h6>
              <p className="text-muted mb-0">Auto-Logout settings</p>
            </div>
            <span className="fw-semibold">4 Hours</span>
          </div>
        </div>
      </div>

      {/* AI Insights & Recommendations */}
      <div className="mt-4 insights-section">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-bold mb-0">
            <i className="bi bi-lightbulb-fill text-primary me-2"></i>
            AI Insights & Recommendations
          </h6>
          <a href="#" className="text-primary fw-semibold small">
            View All
          </a>
        </div>

        <div className="row gy-3 gx-3">
          {[
            {
              icon: "bi-exclamation-triangle text-danger",
              title: "Quality Risk",
              status: "HIGH",
              statusColor: "danger",
              desc: "Weather conditions may impact concrete quality due to humidity and temperature changes.",
              action: "View Details",
            },
            {
              icon: "bi-cash-stack text-success",
              title: "Deposits",
              status: "MEDIUM",
              statusColor: "success",
              desc: "$245k in client deposits expected this quarter; ensure proper invoicing and bank reconciliation.",
              action: "Process",
            },
            {
              icon: "bi-file-earmark-text text-primary",
              title: "Documents",
              status: "NEW",
              statusColor: "primary",
              desc: "3 permit applications require review for the upcoming construction phase.",
              action: "Review",
            },
          ].map((item, i) => (
            <div className="col-md-4" key={i}>
              <div className="insight-card d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <div className={`icon-circle bg-light-${item.statusColor} me-2`}>
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <div>
                    <div className="d-flex align-items-center mb-1">
                      <span className="fw-semibold me-2">{item.title}</span>
                      <span
                        className={`status-badge bg-light-${item.statusColor} text-${item.statusColor} fw-semibold`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <small className="text-muted">{item.desc.slice(0, 50)}...</small>
                  </div>
                </div>
                <button
                  className="btn btn-link text-primary fw-semibold small"
                  onClick={() => handleDetailShow(item)}
                >
                  {item.action}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* -------- Settings Modal Form -------- */}
      <Modal show={showModal} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-semibold text-dark fs-5">
            ⚙️ {modalTitle}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Configuration Name</Form.Label>
              <Form.Control type="text" placeholder="Enter configuration name" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Details</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Enter additional details"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select>
                <option>Active</option>
                <option>Inactive</option>
                <option>Pending</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="border-0">
          <Button variant="light" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="warning" className="text-white" onClick={handleClose}>
            Save Settings
          </Button>
        </Modal.Footer>
      </Modal>

      {/* -------- Detail View Modal -------- */}
      <Modal show={showDetailModal} onHide={handleDetailClose} centered size="md">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-semibold text-dark fs-5">
            🧠 {detailData.title} Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <p className="text-muted small mb-2">
              <strong>Status:</strong>{" "}
              <span className={`text-${detailData.statusColor}`}>
                {detailData.status}
              </span>
            </p>
            <p className="text-dark mb-0">{detailData.desc}</p>
          </div>
        </Modal.Body>
        <Modal.Footer className="border-0">
          <Button variant="light" onClick={handleDetailClose}>
            Close
          </Button>
          <Button variant="warning" className="text-white" onClick={handleDetailClose}>
            Okay
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CeoSettings;
