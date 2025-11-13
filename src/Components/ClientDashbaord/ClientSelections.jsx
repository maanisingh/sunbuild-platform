import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Home } from 'lucide-react';
import { Modal, Button, Form } from 'react-bootstrap';
import './ClientSelections.css';

const ClientSelections = () => {
  const [selections] = useState([
    {
      id: 1,
      title: 'Kitchen Cabinets',
      description: 'Cabinet style, color, and hardware selection',
      allowanceUsed: 65,
      dueDate: '2/1/2024',
      priority: 'HIGH',
      status: 'DUE SOON'
    },
    {
      id: 2,
      title: 'Kitchen Cabinets',
      description: 'Cabinet style, color, and hardware selection',
      allowanceUsed: 65,
      dueDate: '2/1/2024',
      priority: 'HIGH',
      status: 'DUE SOON'
    },
    {
      id: 3,
      title: 'Kitchen Cabinets',
      description: 'Cabinet style, color, and hardware selection',
      allowanceUsed: 65,
      dueDate: '2/1/2024',
      priority: 'HIGH',
      status: 'DUE SOON'
    }
  ]);

  // State for modals
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [selectedSelection, setSelectedSelection] = useState(null);
  const [question, setQuestion] = useState({
    title: '',
    content: ''
  });

  // Event handlers
  const handleApprove = (selection) => {
    setSelectedSelection(selection);
    setShowApproveModal(true);
  };

  const handleAskQuestion = (selection) => {
    setSelectedSelection(selection);
    setQuestion({
      title: '',
      content: ''
    });
    setShowQuestionModal(true);
  };

  const handleConfirmApprove = () => {
    alert(`Selection "${selectedSelection?.title}" has been approved!`);
    setShowApproveModal(false);
  };

  const handleSubmitQuestion = () => {
    if (question.title && question.content) {
      alert(`Question submitted for "${selectedSelection?.title}"!`);
      setShowQuestionModal(false);
      setQuestion({
        title: '',
        content: ''
      });
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="selections-dashboard-wrapper">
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

      <div className="selections-dashboard-container">
        {/* Header */}
        <div className="selections-dashboard-header">
          <h1 className="selections-dashboard-title">Your Selections</h1>
          <button className="selections-dashboard-filter-btn">
            <SlidersHorizontal size={18} />
            <span>Filter</span>
          </button>
        </div>

        {/* Selection Cards */}
        {selections.map((selection) => (
          <div key={selection.id} className="selections-dashboard-card">
            {/* Card Header */}
            <div className="selections-dashboard-card-header">
              <div className="selections-dashboard-card-left">
                <h2 className="selections-dashboard-card-title">
                  {selection.title}
                </h2>
                <p className="selections-dashboard-card-description">
                  {selection.description}
                </p>
              </div>
              <div className="selections-dashboard-badges">
                <span className="selections-dashboard-badge selections-dashboard-badge-high">
                  {selection.priority}
                </span>
                <span className="selections-dashboard-badge selections-dashboard-badge-due">
                  {selection.status}
                </span>
              </div>
            </div>

            {/* Allowance Progress */}
            <div className="selections-dashboard-allowance">
              <div className="selections-dashboard-allowance-header">
                <p className="selections-dashboard-allowance-label">
                  Allowance Used
                </p>
                <span className="selections-dashboard-allowance-value">
                  {selection.allowanceUsed}%
                </span>
              </div>
              <div className="selections-dashboard-progress-wrapper">
                <div
                  className="selections-dashboard-progress-bar selections-dashboard-progress-yellow"
                  style={{ width: `${selection.allowanceUsed}%` }}
                />
                <div
                  className="selections-dashboard-progress-bar selections-dashboard-progress-purple"
                  style={{ width: `${100 - selection.allowanceUsed}%`, left: `${selection.allowanceUsed}%` }}
                />
              </div>
            </div>

            {/* Card Footer */}
            <div className="selections-dashboard-card-footer">
              <div className="selections-dashboard-due-date">
                Due: {selection.dueDate}
              </div>
              <div className="selections-dashboard-actions">
                <button 
                  className="selections-dashboard-btn selections-dashboard-btn-approve"
                  onClick={() => handleApprove(selection)}
                >
                  Approve
                </button>
                <button 
                  className="selections-dashboard-btn selections-dashboard-btn-question"
                  onClick={() => handleAskQuestion(selection)}
                >
                  Ask Question
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Approve Selection Modal */}
      <Modal show={showApproveModal} onHide={() => setShowApproveModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Approve Selection</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedSelection && (
            <>
              <h5>{selectedSelection.title}</h5>
              <p><strong>Description:</strong> {selectedSelection.description}</p>
              <p><strong>Allowance Used:</strong> {selectedSelection.allowanceUsed}%</p>
              <p><strong>Due Date:</strong> {selectedSelection.dueDate}</p>
              <p><strong>Priority:</strong> {selectedSelection.priority}</p>
              <p><strong>Status:</strong> {selectedSelection.status}</p>
              <div className="mt-3">
                <p>Are you sure you want to approve this selection?</p>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowApproveModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleConfirmApprove}>
            Approve Selection
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Ask Question Modal */}
      <Modal show={showQuestionModal} onHide={() => setShowQuestionModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Ask a Question</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Question Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter question title..."
                value={question.title}
                onChange={(e) => setQuestion({...question, title: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Question Details</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Type your question here..."
                value={question.content}
                onChange={(e) => setQuestion({...question, content: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowQuestionModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitQuestion}>
            Submit Question
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ClientSelections;