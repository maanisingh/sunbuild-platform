import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, ProgressBar, Modal, Alert } from 'react-bootstrap';
import { FaBuilding, FaFileAlt, FaRocket, FaDollarSign, FaCheck, FaChartLine, FaSearch, FaPlus, FaEye, FaEdit, FaPaperPlane, FaClock, FaInfoCircle } from 'react-icons/fa';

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
    clientName: "", projectType: "", value: "", submittedDate: "", 
    responseExpectedDate: "", winProbability: 50, notes: ""
  });

  const proposals = [
    {
      id: 1, clientName: "Parker Development", projectType: "Multi-unit Complex",
      status: "Under Review", statusType: "warning", winProbability: 85,
      value: "$1,675,000", submittedDate: "9/5/2025", responseExpectedDate: "9/15/2025",
      daysRemaining: 590, notes: "Proposal for multi-unit complex development in downtown area."
    },
    {
      id: 2, clientName: "Parker Development", projectType: "Multi-unit Complex",
      status: "Negotiating", statusType: "primary", winProbability: 70,
      value: "$1,675,000", submittedDate: "9/5/2025", responseExpectedDate: "9/15/2025",
      daysRemaining: 590, notes: "Currently in negotiation phase with client representatives."
    },
    {
      id: 3, clientName: "Parker Development", projectType: "Multi-unit Complex",
      status: "Pending Approval", statusType: "dark", winProbability: 60,
      value: "$1,675,000", submittedDate: "9/5/2025", responseExpectedDate: "9/15/2025",
      daysRemaining: 590, notes: "Waiting for internal approval before final submission."
    }
  ];

  const insights = [
    {
      id: 1, title: "Quality Risk", status: "HIGH", statusType: "danger",
      description: "Weather conditions may impact concrete",
      details: "Weather forecasts indicate potential rain in next 48 hours which may affect concrete pouring for Johnson project."
    },
    {
      id: 2, title: "Deposits", status: "MEDIUM", statusType: "success",
      description: "$245k in client deposits expected",
      details: "Three clients have indicated they will be making deposits totaling $245,000 by end of this week."
    },
    {
      id: 3, title: "Documents", status: "NEW", statusType: "info",
      description: "3 permit applications require review",
      details: "Building permit applications for Smith, Williams, and Davis projects require review before submission."
    }
  ];

  const notify = (message, variant = "success") => {
    setNotificationMessage(message);
    setNotificationVariant(variant);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const actions = {
    createProposal: () => setShowCreateModal(true),
    saveProposal: () => {
      notify("Proposal created successfully!");
      setNewProposal({ clientName: "", projectType: "", value: "", submittedDate: "", responseExpectedDate: "", winProbability: 50, notes: "" });
      setShowCreateModal(false);
    },
    viewProposal: (proposal) => {
      setSelectedProposal(proposal);
      setShowViewModal(true);
    },
    editProposal: (proposal) => {
      setSelectedProposal(proposal);
      setShowEditModal(true);
    },
    followUp: (proposal) => notify(`Follow-up scheduled for ${proposal.clientName}`),
    viewInsight: (insight) => {
      setSelectedInsight(insight);
      setShowInsightModal(true);
    },
    processInsight: (insight) => notify(`Processing: ${insight.title}`),
    reviewInsight: (insight) => notify(`Reviewing: ${insight.title}`),
    viewAllInsights: () => notify("Opening all insights view..."),
    formChange: (e) => setNewProposal(prev => ({ ...prev, [e.target.name]: e.target.value })),
    editFormChange: (e) => setSelectedProposal(prev => ({ ...prev, [e.target.name]: e.target.value })),
    saveEdit: () => {
      notify("Proposal updated successfully!");
      setShowEditModal(false);
    }
  };

  return (
    <Container fluid className="p-3" style={{ backgroundColor: '#ffff', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Notification */}
      {showNotification && (
        <Alert variant={notificationVariant} className="position-fixed top-0 end-0 m-3" style={{ zIndex: 9999 }} dismissible onClose={() => setShowNotification(false)}>
          {notificationMessage}
        </Alert>
      )}

      {/* Header */}
      <div className="bg-white rounded p-2 mb-3 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className="text-white rounded d-flex align-items-center justify-content-center" style={{ backgroundColor: '#9C27B0', width: '24px', height: '24px', fontSize: '12px' }}>S</div>
          <span className="fw-semibold">Sales Management</span>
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
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column justify-content-between">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="d-flex align-items-center justify-content-center text-white rounded-2" style={{ backgroundColor: item.color, width: '40px', height: '40px' }}>
                    {item.icon}
                  </div>
                  <div className="small text-secondary">{item.title}</div>
                </div>
                <div className="fs-5 fw-bold">{item.value}</div>
                <div className="d-flex align-items-center gap-1 small text-success">
                  {item.change} <span>&#8593;</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Active Proposals Section */}
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0 fw-semibold">Active Proposals</h5>
            <div className="d-flex gap-2">
              <Form.Control type="text" placeholder="Search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '150px' }} />
              <Button variant="warning" onClick={actions.createProposal} style={{ backgroundColor: '#f39c12', borderColor: '#f39c12' }}>
                <FaPlus className="me-1" /> Create Proposal
              </Button>
            </div>
          </div>

          {proposals.map(proposal => (
            <Card key={proposal.id} className="mb-3 border-light">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h6 className="mb-1 fw-semibold">{proposal.clientName}</h6>
                    <p className="mb-0 small text-secondary">{proposal.projectType}</p>
                  </div>
                  <div className="d-flex gap-2">
                    <Badge bg={proposal.statusType} className="rounded-pill">{proposal.status}</Badge>
                    <Badge bg="light" text="dark" className="rounded-pill" style={{ border: '1px solid #9b59b6', color: '#9b59b6' }}>
                      {proposal.winProbability}% Win
                    </Badge>
                  </div>
                </div>

                <Row className="mb-3 g-3">
                  <Col md={4}>
                    <small className="text-secondary d-block mb-1">Value</small>
                    <div className="fs-6 fw-semibold">{proposal.value}</div>
                  </Col>
                  <Col md={4}>
                    <small className="text-secondary d-block mb-1">Submitted</small>
                    <div className="fs-6 fw-semibold">{proposal.submittedDate}</div>
                  </Col>
                  <Col md={4}>
                    <small className="text-secondary d-block mb-1">Response Expected</small>
                    <div className="fs-6 fw-semibold">{proposal.responseExpectedDate}</div>
                  </Col>
                </Row>

                <div className="mb-3">
                  <small className="d-block mb-2 fw-semibold">Win Probability</small>
                  <ProgressBar now={proposal.winProbability} variant="warning" style={{ height: '8px' }} />
                </div>

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                  <small className="text-secondary d-flex align-items-center gap-1">
                    <FaClock /> {proposal.daysRemaining} days remaining
                  </small>
                  <div className="d-flex gap-2">
                    <Button variant="outline-secondary" size="sm" onClick={() => actions.viewProposal(proposal)}>
                      <FaEye className="me-1" /> View
                    </Button>
                    <Button variant="outline-secondary" size="sm" onClick={() => actions.editProposal(proposal)}>
                      <FaEdit className="me-1" /> Edit
                    </Button>
                    <Button variant="outline-primary" size="sm" onClick={() => actions.followUp(proposal)} style={{ color: '#9b59b6', borderColor: '#9b59b6' }}>
                      <FaPaperPlane className="me-1" /> Follow Up
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
        </Card.Body>
      </Card>

      {/* AI Insights Section */}
      <Card className="shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0 fw-semibold d-flex align-items-center gap-2">
              <FaInfoCircle style={{ color: '#9b59b6' }} /> AI Insights & Recommendations
            </h5>
            <Button variant="link" onClick={actions.viewAllInsights} style={{ color: '#9b59b6', textDecoration: 'none' }}>
              View All
            </Button>
          </div>

          <Row className="g-3">
            {insights.map(insight => (
              <Col md={4} key={insight.id}>
                <Card className="h-100" style={{ border: '2px solid #d3d3d3' }}>
                  <Card.Body>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <strong className={`text-${insight.statusType === 'danger' ? 'danger' : insight.statusType === 'success' ? 'success' : 'primary'}`}>
                        {insight.title}
                      </strong>
                      <Badge bg={insight.statusType} className="rounded-pill">{insight.status}</Badge>
                    </div>
                    <p className="mb-2 small text-secondary">{insight.description}</p>
                    <Button variant="link" className="p-0 text-decoration-none" style={{ color: '#9b59b6' }} onClick={() => actions.viewInsight(insight)}>
                      View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>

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
                  <Form.Control name="clientName" value={newProposal.clientName} onChange={actions.formChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="projectType">
                  <Form.Label>Project Type</Form.Label>
                  <Form.Control name="projectType" value={newProposal.projectType} onChange={actions.formChange} />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="value">
                  <Form.Label>Value</Form.Label>
                  <Form.Control name="value" value={newProposal.value} onChange={actions.formChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="winProbability">
                  <Form.Label>Win Probability (%)</Form.Label>
                  <Form.Control type="number" name="winProbability" value={newProposal.winProbability} onChange={actions.formChange} min="0" max="100" />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="submittedDate">
                  <Form.Label>Submitted Date</Form.Label>
                  <Form.Control type="date" name="submittedDate" value={newProposal.submittedDate} onChange={actions.formChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="responseExpectedDate">
                  <Form.Label>Response Expected Date</Form.Label>
                  <Form.Control type="date" name="responseExpectedDate" value={newProposal.responseExpectedDate} onChange={actions.formChange} />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3" controlId="notes">
              <Form.Label>Notes</Form.Label>
              <Form.Control as="textarea" rows={3} name="notes" value={newProposal.notes} onChange={actions.formChange} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={actions.saveProposal}>Create Proposal</Button>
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
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>Close</Button>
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
                    <Form.Control name="clientName" value={selectedProposal.clientName} onChange={actions.editFormChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="editProjectType">
                    <Form.Label>Project Type</Form.Label>
                    <Form.Control name="projectType" value={selectedProposal.projectType} onChange={actions.editFormChange} />
                  </Form.Group>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="editValue">
                    <Form.Label>Value</Form.Label>
                    <Form.Control name="value" value={selectedProposal.value} onChange={actions.editFormChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="editWinProbability">
                    <Form.Label>Win Probability (%)</Form.Label>
                    <Form.Control type="number" name="winProbability" value={selectedProposal.winProbability} onChange={actions.editFormChange} min="0" max="100" />
                  </Form.Group>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="editSubmittedDate">
                    <Form.Label>Submitted Date</Form.Label>
                    <Form.Control type="date" name="submittedDate" value={selectedProposal.submittedDate} onChange={actions.editFormChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="editResponseExpectedDate">
                    <Form.Label>Response Expected Date</Form.Label>
                    <Form.Control type="date" name="responseExpectedDate" value={selectedProposal.responseExpectedDate} onChange={actions.editFormChange} />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3" controlId="editNotes">
                <Form.Label>Notes</Form.Label>
                <Form.Control as="textarea" rows={3} name="notes" value={selectedProposal.notes} onChange={actions.editFormChange} />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={actions.saveEdit}>Save Changes</Button>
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
                <Badge bg={selectedInsight.statusType}>{selectedInsight.status}</Badge>
              </div>
              <p>{selectedInsight.description}</p>
              <hr />
              <p>{selectedInsight.details}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>Close</Button>
          <Button variant="primary" onClick={() => {
            selectedInsight?.title === "Documents" ? actions.reviewInsight(selectedInsight) : actions.processInsight(selectedInsight);
            setShowInsightModal(false);
          }}>
            Take Action
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Proposals;