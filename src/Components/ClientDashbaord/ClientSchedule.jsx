import React, { useState } from "react";
import { Eye, Mail, Clock, User, Home } from "lucide-react";
import { Modal, Button, Form } from "react-bootstrap";
import "./ClientSchedule.css";

const ClientSchedule = () => {
  const [scheduleItems] = useState([
    {
      id: 1,
      title: "Electrical Rough-In",
      description: "Install electrical wiring and outlets",
      contractor: "Lightning Electric",
      duration: "3 days",
      date: "2/20/2024",
      status: "starting soon",
    },
    {
      id: 2,
      title: "Electrical Rough-In",
      description: "Install electrical wiring and outlets",
      contractor: "Lightning Electric",
      duration: "3 days",
      date: "2/20/2024",
      status: "starting soon",
    },
    {
      id: 3,
      title: "Electrical Rough-In",
      description: "Install electrical wiring and outlets",
      contractor: "Lightning Electric",
      duration: "3 days",
      date: "2/20/2024",
      status: "starting soon",
    },
  ]);

  // State for modals
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [message, setMessage] = useState({
    recipient: '',
    subject: '',
    content: ''
  });

  // Event handlers
  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowDetailsModal(true);
  };

  const handleMessagePM = (item) => {
    setSelectedItem(item);
    setMessage({
      recipient: item.contractor,
      subject: `Regarding: ${item.title}`,
      content: ''
    });
    setShowMessageModal(true);
  };

  const handleSendMessage = () => {
    if (message.recipient && message.subject && message.content) {
      alert("Message sent successfully!");
      setShowMessageModal(false);
      setMessage({
        recipient: '',
        subject: '',
        content: ''
      });
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="projsched-main-wrapper">
      {/* Header */}
      <div className="cdash-header-section">
        <div className="cdash-container">
          <div className="cdash-brand-logo ms-4">
            <Home
              size={23}
              style={{
                backgroundColor: "#2cc9d7",
                color: "white",
                padding: "5px",
                borderRadius: "7px",
              }}
            />
            <span>Client Home owner</span>
          </div>
        </div>
      </div>

      <div className="projsched-container">
        <h1 className="projsched-header-title">Project Schedule</h1>

        {scheduleItems.map((item) => (
          <div key={item.id} className="projsched-card">
            {/* Card Header */}
            <div className="projsched-card-header">
              <div className="projsched-card-left">
                <h2 className="projsched-card-title">{item.title}</h2>
                <p className="projsched-card-description">{item.description}</p>
              </div>
              <div className="projsched-card-right">
                <span className="projsched-date">{item.date}</span>
                <span className="projsched-status-badge">{item.status}</span>
              </div>
            </div>

            {/* Card Info */}
            <div className="projsched-card-info">
              <div className="projsched-info-item">
                <User size={18} className="projsched-info-icon" />
                <span>Contractor: {item.contractor}</span>
              </div>
              <div className="projsched-info-item">
                <Clock size={18} className="projsched-info-icon" />
                <span>Duration: {item.duration}</span>
              </div>
            </div>

            {/* Card Actions */}
            <div className="projsched-card-actions">
              <button 
                className="projsched-btn projsched-btn-view"
                onClick={() => handleViewDetails(item)}
              >
                <Eye size={18} />
                <span>View details</span>
              </button>
              <button 
                className="projsched-btn projsched-btn-message"
                onClick={() => handleMessagePM(item)}
              >
                <Mail size={18} />
                <span>Message PM</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View Details Modal */}
      <Modal show={showDetailsModal} onHide={() => setShowDetailsModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Schedule Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedItem && (
            <>
              <h5>{selectedItem.title}</h5>
              <p><strong>Description:</strong> {selectedItem.description}</p>
              <p><strong>Contractor:</strong> {selectedItem.contractor}</p>
              <p><strong>Duration:</strong> {selectedItem.duration}</p>
              <p><strong>Date:</strong> {selectedItem.date}</p>
              <p><strong>Status:</strong> {selectedItem.status}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetailsModal(false)}>
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              handleMessagePM(selectedItem);
              setShowDetailsModal(false);
            }}
          >
            Message Contractor
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Message PM Modal */}
      <Modal show={showMessageModal} onHide={() => setShowMessageModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Send Message</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>To</Form.Label>
              <Form.Control
                type="text"
                value={message.recipient}
                onChange={(e) => setMessage({...message, recipient: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Subject</Form.Label>
              <Form.Control
                type="text"
                value={message.subject}
                onChange={(e) => setMessage({...message, subject: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={message.content}
                onChange={(e) => setMessage({...message, content: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowMessageModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSendMessage}
          >
            Send Message
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ClientSchedule;