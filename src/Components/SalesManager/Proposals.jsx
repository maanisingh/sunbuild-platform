import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, ProgressBar, Modal, Alert } from 'react-bootstrap';
import { FaBuilding, FaFileAlt, FaRocket, FaDollarSign, FaCheck, FaChartLine, FaSearch, FaPlus, FaEye, FaEdit, FaPaperPlane, FaClock, FaInfoCircle, FaTimes } from 'react-icons/fa';

const Proposals = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationVariant, setNotificationVariant] = useState("success");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [newProposal, setNewProposal] = useState({
    clientName: "",
    projectType: "",
    value: "",
    submittedDate: "",
    responseExpectedDate: "",
    winProbability: 50,
    notes: ""
  });

  const proposals = [
    {
      id: 1,
      clientName: "Parker Development",
      projectType: "Multi-unit Complex",
      status: "Under Review",
      statusType: "warning",
      winProbability: 85,
      value: "$1,675,000",
      submittedDate: "9/5/2025",
      responseExpectedDate: "9/15/2025",
      daysRemaining: 590,
      notes: "Proposal for multi-unit complex development in downtown area."
    },
    {
      id: 2,
      clientName: "Parker Development",
      projectType: "Multi-unit Complex",
      status: "Negotiating",
      statusType: "primary",
      winProbability: 70,
      value: "$1,675,000",
      submittedDate: "9/5/2025",
      responseExpectedDate: "9/15/2025",
      daysRemaining: 590,
      notes: "Currently in negotiation phase with client representatives."
    },
    {
      id: 3,
      clientName: "Parker Development",
      projectType: "Multi-unit Complex",
      status: "Pending Approval",
      statusType: "dark",
      winProbability: 60,
      value: "$1,675,000",
      submittedDate: "9/5/2025",
      responseExpectedDate: "9/15/2025",
      daysRemaining: 590,
      notes: "Waiting for internal approval before final submission."
    }
  ];

  const insights = [
    {
      id: 1,
      title: "Quality Risk",
      status: "HIGH",
      statusType: "danger",
      description: "Weather conditions may impact concrete",
      details: "Weather forecasts indicate potential rain in the next 48 hours which may affect concrete pouring for Johnson project. Consider rescheduling or implementing protective measures."
    },
    {
      id: 2,
      title: "Deposits",
      status: "MEDIUM",
      statusType: "success",
      description: "$245k in client deposits expected",
      details: "Three clients have indicated they will be making deposits totaling $245,000 by end of this week. Ensure proper tracking and allocation to respective projects."
    },
    {
      id: 3,
      title: "Documents",
      status: "NEW",
      statusType: "info",
      description: "3 permit applications require review",
      details: "Building permit applications for Smith, Williams, and Davis projects require review before submission to municipal office by Friday."
    }
  ];

  const handleShowNotification = (message, variant = "success") => {
    setNotificationMessage(message);
    setNotificationVariant(variant);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleCreateProposal = () => {
    setShowCreateModal(true);
  };

  const handleSaveProposal = () => {
    handleShowNotification("Proposal created successfully!");
    setNewProposal({
      clientName: "",
      projectType: "",
      value: "",
      submittedDate: "",
      responseExpectedDate: "",
      winProbability: 50,
      notes: ""
    });
    setShowCreateModal(false);
  };

  const handleViewProposal = (proposal) => {
    setSelectedProposal(proposal);
    setShowViewModal(true);
  };

  const handleEditProposal = (proposal) => {
    setSelectedProposal(proposal);
    setShowEditModal(true);
  };

  const handleFollowUp = (proposal) => {
    handleShowNotification(`Follow-up scheduled for ${proposal.clientName}`);
  };

  const handleViewInsight = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  const handleProcessInsight = (insight) => {
    handleShowNotification(`Processing: ${insight.title}`);
  };

  const handleReviewInsight = (insight) => {
    handleShowNotification(`Reviewing: ${insight.title}`);
  };

  const handleViewAllInsights = () => {
    handleShowNotification("Opening all insights view...");
  };

  const handleProposalFormChange = (e) => {
    const { name, value } = e.target;
    setNewProposal({ ...newProposal, [name]: value });
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setSelectedProposal({ ...selectedProposal, [name]: value });
  };

  const handleSaveEdit = () => {
    handleShowNotification("Proposal updated successfully!");
    setShowEditModal(false);
  };

  return (
    <Container fluid style={{ padding: '20px', backgroundColor: '#ffff', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Notification */}
      {showNotification && (
        <Alert 
          variant={notificationVariant} 
          className="position-fixed" 
          style={{ 
            top: '20px', 
            right: '20px', 
            zIndex: 1000, 
            minWidth: '300px' 
          }}
          onClose={() => setShowNotification(false)}
          dismissible
        >
          {notificationMessage}
        </Alert>
      )}

      {/* Header */}
      <div style={{
        backgroundColor: '#FFF8E1',
        padding: '10px 15px',
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            backgroundColor: '#9C27B0',
            width: '24px',
            height: '24px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '12px'
          }}>
            S
          </div>
          <span style={{ fontWeight: '600', color: '#333' }}>Sales Management</span>
        </div>
        <div style={{
          backgroundColor: '#F5F5F5',
          borderRadius: '4px',
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>

      {/* Metrics Cards */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaBuilding />, title: 'Total Leads', value: '156', change: '+11.01%', color: '#bdc3c7' },
          { icon: <FaFileAlt />, title: 'Active Proposals', value: '23', change: '+11.01%', color: '#9b59b6' },
          { icon: <FaRocket />, title: 'Conversion Rate', value: '68%', change: '+11.01%', color: '#2ecc71' },
          { icon: <FaDollarSign />, title: 'Average Deal Size', value: '$485K', change: '+11.01%', color: '#f1c40f' },
          { icon: <FaCheck />, title: 'Closed Deals', value: '12', change: '+11.01%', color: '#3498db' },
          { icon: <FaChartLine />, title: 'Revenue', value: '$850K', change: '+11.01%', color: '#e74c3c' }
        ].map((item, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={2}>
            <Card style={{
              backgroundColor: '#fff',
              borderRadius: '8px',
              padding: '15px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{
                  backgroundColor: item.color,
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  {item.icon}
                </div>
                <div style={{ fontSize: '12px', color: '#666' }}>{item.title}</div>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#333' }}>{item.value}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#27ae60' }}>
                {item.change}
                <span style={{ fontSize: '14px' }}>&#8593;</span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Active Proposals Section */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h5 style={{ margin: '0', fontWeight: '600', color: '#333' }}>Active Proposals</h5>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Form.Control
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '150px',
                padding: '8px 12px',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '14px'
              }}
            />
            <Button
              variant="warning"
              onClick={handleCreateProposal}
              style={{
                backgroundColor: '#f39c12',
                borderColor: '#f39c12',
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <FaPlus /> Create Proposal
            </Button>
          </div>
        </div>

        {/* Proposal Cards */}
        {proposals.map((proposal, index) => (
          <Card key={index} style={{
            marginBottom: '20px',
            borderRadius: '8px',
            border: '1px solid #eee',
            overflow: 'hidden'
          }}>
            <Card.Body style={{ padding: '20px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '15px'
              }}>
                <div>
                  <h6 style={{ margin: '0 0 5px 0', fontWeight: '600', color: '#333' }}>{proposal.clientName}</h6>
                  <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>{proposal.projectType}</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Badge bg={proposal.statusType} style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    padding: '6px 12px',
                    borderRadius: '16px'
                  }}>
                    {proposal.status}
                  </Badge>
                  <Badge bg="light" text="dark" style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    border: '1px solid #9b59b6',
                    color: '#9b59b6'
                  }}>
                    {proposal.winProbability}% Win
                  </Badge>
                </div>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '15px',
                flexWrap: 'wrap',
                gap: '15px'
              }}>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Value</div>
                  <div style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>{proposal.value}</div>
                </div>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Submitted</div>
                  <div style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>{proposal.submittedDate}</div>
                </div>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Response Expected</div>
                  <div style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>{proposal.responseExpectedDate}</div>
                </div>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>Win Probability</div>
                <ProgressBar
                  now={proposal.winProbability}
                  style={{
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: '#ecf0f1'
                  }}
                  variant="warning"
                >
                  <div style={{
                    position: 'absolute',
                    right: '0',
                    top: '-20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#333'
                  }}>
                    {proposal.winProbability}%
                  </div>
                </ProgressBar>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#666' }}>
                  <FaClock /> {proposal.daysRemaining} days remaining
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleViewProposal(proposal)} style={{
                    fontSize: '12px',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <FaEye /> View
                  </Button>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleEditProposal(proposal)} style={{
                    fontSize: '12px',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <FaEdit /> Edit
                  </Button>
                  <Button variant="outline-primary" size="sm" onClick={() => handleFollowUp(proposal)} style={{
                    fontSize: '12px',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    color: '#9b59b6',
                    borderColor: '#9b59b6'
                  }}>
                    <FaPaperPlane /> Follow Up
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* AI Insights & Recommendations Section */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px'
        }}>
          <h5 style={{ margin: '0', fontWeight: '600', color: '#333', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaInfoCircle style={{ color: '#9b59b6' }} />
            AI Insights & Recommendations
          </h5>
          <Button variant="link" onClick={handleViewAllInsights} style={{
            fontSize: '14px',
            color: '#9b59b6',
            padding: '0',
            textDecoration: 'none'
          }}>
            View All
          </Button>
        </div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          {insights.map((insight, index) => (
            <div key={index} style={{
              backgroundColor: insight.statusType === 'danger' ? '#fdf2f8' : 
                              insight.statusType === 'success' ? '#f0fdf4' : '#f8fafc',
              border: `1px solid ${insight.statusType === 'danger' ? '#fccfe8' : 
                              insight.statusType === 'success' ? '#dcfce7' : '#e2e8f0'}`,
              borderRadius: '8px',
              padding: '12px',
              flex: '1',
              minWidth: '200px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: insight.statusType === 'danger' ? '#d6336c' : 
                                                                              insight.statusType === 'success' ? '#198754' : '#0d6efd' }}>
                  {insight.title}
                </span>
                <Badge bg={insight.statusType} style={{
                  fontSize: '10px',
                  padding: '2px 6px',
                  borderRadius: '12px',
                  fontWeight: '600'
                }}>
                  {insight.status}
                </Badge>
              </div>
              <p style={{ margin: '0', fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                {insight.description}
              </p>
              <Button 
                variant="link" 
                onClick={() => handleViewInsight(insight)}
                style={{
                  fontSize: '12px',
                  color: '#9b59b6',
                  padding: '0',
                  textDecoration: 'none'
                }}
              >
                View Details
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Create Proposal Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Proposal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="clientName">
                  <Form.Label>Client Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="clientName"
                    value={newProposal.clientName}
                    onChange={handleProposalFormChange}
                    placeholder="Enter client name"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="projectType">
                  <Form.Label>Project Type</Form.Label>
                  <Form.Control
                    type="text"
                    name="projectType"
                    value={newProposal.projectType}
                    onChange={handleProposalFormChange}
                    placeholder="Enter project type"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="value">
                  <Form.Label>Value</Form.Label>
                  <Form.Control
                    type="text"
                    name="value"
                    value={newProposal.value}
                    onChange={handleProposalFormChange}
                    placeholder="Enter proposal value"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="winProbability">
                  <Form.Label>Win Probability (%)</Form.Label>
                  <Form.Control
                    type="number"
                    name="winProbability"
                    value={newProposal.winProbability}
                    onChange={handleProposalFormChange}
                    min="0"
                    max="100"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="submittedDate">
                  <Form.Label>Submitted Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="submittedDate"
                    value={newProposal.submittedDate}
                    onChange={handleProposalFormChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="responseExpectedDate">
                  <Form.Label>Response Expected Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="responseExpectedDate"
                    value={newProposal.responseExpectedDate}
                    onChange={handleProposalFormChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3" controlId="notes">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={newProposal.notes}
                onChange={handleProposalFormChange}
                placeholder="Enter proposal notes"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveProposal}>
            Create Proposal
          </Button>
        </Modal.Footer>
      </Modal>

      {/* View Proposal Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Proposal Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedProposal && (
            <>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Client Name:</strong> {selectedProposal.clientName}</p>
                  <p><strong>Project Type:</strong> {selectedProposal.projectType}</p>
                  <p><strong>Status:</strong> <Badge bg={selectedProposal.statusType}>{selectedProposal.status}</Badge></p>
                </Col>
                <Col md={6}>
                  <p><strong>Value:</strong> {selectedProposal.value}</p>
                  <p><strong>Win Probability:</strong> {selectedProposal.winProbability}%</p>
                  <p><strong>Days Remaining:</strong> {selectedProposal.daysRemaining}</p>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Submitted Date:</strong> {selectedProposal.submittedDate}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Response Expected Date:</strong> {selectedProposal.responseExpectedDate}</p>
                </Col>
              </Row>
              <Row>
                <Col md={12}>
                  <p><strong>Notes:</strong> {selectedProposal.notes}</p>
                </Col>
              </Row>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Proposal Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Proposal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedProposal && (
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="editClientName">
                    <Form.Label>Client Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="clientName"
                      value={selectedProposal.clientName}
                      onChange={handleEditFormChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="editProjectType">
                    <Form.Label>Project Type</Form.Label>
                    <Form.Control
                      type="text"
                      name="projectType"
                      value={selectedProposal.projectType}
                      onChange={handleEditFormChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="editValue">
                    <Form.Label>Value</Form.Label>
                    <Form.Control
                      type="text"
                      name="value"
                      value={selectedProposal.value}
                      onChange={handleEditFormChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="editWinProbability">
                    <Form.Label>Win Probability (%)</Form.Label>
                    <Form.Control
                      type="number"
                      name="winProbability"
                      value={selectedProposal.winProbability}
                      onChange={handleEditFormChange}
                      min="0"
                      max="100"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="editSubmittedDate">
                    <Form.Label>Submitted Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="submittedDate"
                      value={selectedProposal.submittedDate}
                      onChange={handleEditFormChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="editResponseExpectedDate">
                    <Form.Label>Response Expected Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="responseExpectedDate"
                      value={selectedProposal.responseExpectedDate}
                      onChange={handleEditFormChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3" controlId="editNotes">
                <Form.Label>Notes</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="notes"
                  value={selectedProposal.notes}
                  onChange={handleEditFormChange}
                />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Insight Details Modal */}
      <Modal show={showInsightModal} onHide={() => setShowInsightModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInsight && (
            <>
              <div className="mb-3">
                <Badge bg={selectedInsight.statusType}>
                  {selectedInsight.status}
                </Badge>
              </div>
              <p>{selectedInsight.description}</p>
              <hr />
              <p>{selectedInsight.details}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              if (selectedInsight?.title === "Quality Risk") {
                handleProcessInsight(selectedInsight);
              } else if (selectedInsight?.title === "Deposits") {
                handleProcessInsight(selectedInsight);
              } else if (selectedInsight?.title === "Documents") {
                handleReviewInsight(selectedInsight);
              }
              setShowInsightModal(false);
            }}
          >
            Take Action
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Proposals;