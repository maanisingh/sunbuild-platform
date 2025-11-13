import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Table, Modal, Alert } from 'react-bootstrap';
import { FaUser, FaChartLine, FaDollarSign, FaCheck, FaRocket, FaFileAlt, FaPhone, FaEnvelope, FaSms, FaEye, FaEdit, FaSearch, FaDownload, FaPlus, FaTimes } from 'react-icons/fa';

const LeadManagement = () => {
  const [show, setShow] = useState({
    notification: false,
    addModal: false,
    detailsModal: false,
    editModal: false,
    insightModal: false
  });
  
  const [notification, setNotification] = useState({ message: "", variant: "success" });
  const [selectedLead, setSelectedLead] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [leadForm, setLeadForm] = useState({
    name: "", email: "", phone: "", estimatedValue: "", 
    source: "", assignedTo: "", nextAction: "", notes: ""
  });

  const leads = [
    {
      id: 1, name: "Robert & Maria Chen", email: "robert.chen@mail.com", phone: "(604) 55-0123",
      estimatedValue: "$675,000", source: "Website", assignedTo: "Sarah Johnson",
      nextAction: "Site Visit Scheduled", notes: "Looking for custom waterfront home. Budget confirmed.",
      status: "Hot Lead", stage: "Proposal"
    },
    {
      id: 2, name: "Robert & Maria Chen", email: "robert.chen@mail.com", phone: "(604) 55-0123",
      estimatedValue: "$675,000", source: "Website", assignedTo: "Sarah Johnson",
      nextAction: "Site Visit Scheduled", notes: "Looking for custom waterfront home. Budget confirmed.",
      status: "Hot Lead", stage: "Proposal"
    }
  ];

  const insights = [
    {
      id: 1, title: "Quality Risk", status: "HIGH", description: "Weather conditions may impact concrete",
      details: "Weather forecasts indicate potential rain in next 48 hours which may affect concrete pouring.",
      action: "View Details"
    },
    {
      id: 2, title: "Deposits", status: "MEDIUM", description: "$245k in client deposits expected",
      details: "Three clients have indicated they will be making deposits totaling $245,000.",
      action: "Process"
    },
    {
      id: 3, title: "Documents", status: "NEW", description: "Contract signatures require review",
      details: "Building permit applications for Smith, Williams, and Davis projects require review.",
      action: "Review"
    }
  ];

  const notify = (message, variant = "success") => {
    setNotification({ message, variant });
    setShow(prev => ({ ...prev, notification: true }));
    setTimeout(() => setShow(prev => ({ ...prev, notification: false })), 3000);
  };

  const actions = {
    addLead: () => {
      setLeadForm({
        name: "", email: "", phone: "", estimatedValue: "", 
        source: "", assignedTo: "", nextAction: "", notes: ""
      });
      setShow(prev => ({ ...prev, addModal: true }));
    },
    saveLead: () => {
      notify("Lead saved successfully!");
      setShow(prev => ({ ...prev, addModal: false, editModal: false }));
    },
    exportLeads: () => notify("Exporting leads data..."),
    viewAllInsights: () => notify("Opening all insights view..."),
    leadAction: (action, lead) => {
      if (action === "view") {
        setSelectedLead(lead);
        setShow(prev => ({ ...prev, detailsModal: true }));
      } else if (action === "edit") {
        setLeadForm({
          name: lead.name, email: lead.email, phone: lead.phone, 
          estimatedValue: lead.estimatedValue, source: lead.source, 
          assignedTo: lead.assignedTo, nextAction: lead.nextAction, notes: lead.notes
        });
        setSelectedLead(lead);
        setShow(prev => ({ ...prev, editModal: true }));
      } else {
        notify(`${action} action for ${lead.name}`);
      }
    },
    insightAction: (insight) => {
      setSelectedInsight(insight);
      setShow(prev => ({ ...prev, insightModal: true }));
    },
    completeInsight: () => {
      notify(`Action completed: ${selectedInsight?.action}`);
      setShow(prev => ({ ...prev, insightModal: false }));
    },
    formChange: (e) => setLeadForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  };

  const StatCard = ({ icon, title, value, color }) => (
    <Col xs={12} sm={6} md={4} lg={2}>
      <Card className="h-100 text-center" style={{ borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <Card.Body>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: '50%', 
            backgroundColor: color, display: 'flex', justifyContent: 'center', 
            alignItems: 'center', margin: '0 auto 0.5rem', color: 'white'
          }}>
            {icon}
          </div>
          <h6 style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>{title}</h6>
          <h4 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '0.25rem' }}>{value}</h4>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
            <span style={{ color: '#28a745', fontSize: '12px' }}>+11.01%</span>
            <FaChartLine style={{ color: '#28a745', fontSize: '10px' }} />
          </div>
        </Card.Body>
      </Card>
    </Col>
  );

  const LeadCard = ({ lead }) => (
    <Col xs={12} key={lead.id}>
      <Card style={{ borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '1rem' }}>
        <Card.Body>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ 
              width: '40px', height: '40px', borderRadius: '50%', 
              backgroundColor: '#9C27B0', display: 'flex', justifyContent: 'center', 
              alignItems: 'center', color: 'white', fontWeight: 'bold', fontSize: '16px'
            }}>
              {lead.name.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>{lead.name}</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>{lead.email} | {lead.phone}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Badge bg="warning" style={{ fontSize: '12px', fontWeight: '600', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                {lead.status}
              </Badge>
              <Badge bg="light" style={{ fontSize: '12px', fontWeight: '600', padding: '0.25rem 0.5rem', borderRadius: '4px', color: '#673AB7', border: '1px solid #673AB7' }}>
                {lead.stage}
              </Badge>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Estimated Value</div>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>{lead.estimatedValue}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Source</div>
              <div style={{ fontSize: '14px' }}>{lead.source}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Assigned</div>
              <div style={{ fontSize: '14px' }}>{lead.assignedTo}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Next Action</div>
              <div style={{ fontSize: '14px' }}>{lead.nextAction}</div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFF3E0', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem' }}>
            <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '0.25rem' }}>
              Next Action: {lead.nextAction}
            </div>
            <div style={{ fontSize: '14px' }}>Notes: {lead.notes}</div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button variant="outline-secondary" size="sm" onClick={() => actions.leadAction("call", lead)}>
                <FaPhone /> Call
              </Button>
              <Button variant="outline-primary" size="sm" onClick={() => actions.leadAction("email", lead)}>
                <FaEnvelope /> Email
              </Button>
              <Button variant="outline-dark" size="sm" onClick={() => actions.leadAction("sms", lead)}>
                <FaSms /> SMS
              </Button>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button variant="outline-secondary" size="sm" onClick={() => actions.leadAction("view", lead)}>
                <FaEye />
              </Button>
              <Button variant="outline-secondary" size="sm" onClick={() => actions.leadAction("edit", lead)}>
                <FaEdit />
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );

  const InsightCard = ({ insight }) => (
    <Col xs={12} md={6} lg={4} key={insight.id}>
      <Card style={{ 
        backgroundColor: 'white', borderRadius: '8px', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
        borderLeft: `4px solid ${insight.status === 'HIGH' ? '#dc3545' : insight.status === 'MEDIUM' ? '#4caf50' : '#9c27b0'}`
      }}>
        <Card.Body>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <div style={{ 
              width: '12px', height: '12px', borderRadius: '50%', 
              backgroundColor: insight.status === 'HIGH' ? '#dc3545' : insight.status === 'MEDIUM' ? '#4caf50' : '#9c27b0'
            }}></div>
            <div style={{ fontSize: '12px', fontWeight: '600', color: insight.status === 'HIGH' ? '#dc3545' : insight.status === 'MEDIUM' ? '#4caf50' : '#9c27b0' }}>
              {insight.title}
            </div>
            <Badge bg={insight.status === 'HIGH' ? 'danger' : insight.status === 'MEDIUM' ? 'success' : 'secondary'} style={{ 
              fontSize: '12px', fontWeight: '600', padding: '0.15rem 0.3rem', borderRadius: '4px'
            }}>
              {insight.status}
            </Badge>
          </div>
          <div style={{ fontSize: '14px', marginBottom: '0.5rem' }}>{insight.description}</div>
          <Button variant="link" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: '500', padding: '0', fontSize: '12px' }} onClick={() => actions.insightAction(insight)}>
            {insight.action}
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Notification */}
      {show.notification && (
        <Alert variant={notification.variant} className="position-fixed" style={{ top: '20px', right: '20px', zIndex: 1000, minWidth: '300px' }} dismissible onClose={() => setShow(prev => ({ ...prev, notification: false }))}>
          {notification.message}
        </Alert>
      )}

      {/* Top Navigation Bar */}
      <div style={{ backgroundColor: '#FFF8E1', padding: '10px 15px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ backgroundColor: '#9C27B0', width: '24px', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px' }}>S</div>
          <span style={{ fontWeight: '600', color: '#333' }}>Sales Management</span>
        </div>
      </div>

      {/* Dashboard Stats */}
      <Container fluid style={{ padding: '1rem' }}>
        <Row className="g-3">
          <StatCard icon={<FaUser />} title="Total Leads" value="156" color="#E3F2FD" />
          <StatCard icon={<FaFileAlt />} title="Active Proposals" value="23" color="#F3E5F5" />
          <StatCard icon={<FaRocket />} title="Conversion Rate" value="68%" color="#E8F5E9" />
          <StatCard icon={<FaDollarSign />} title="Average Deal Size" value="$485K" color="#FFF3E0" />
          <StatCard icon={<FaCheck />} title="Closed Deals" value="12" color="#ECEFF1" />
          <StatCard icon={<FaChartLine />} title="Revenue" value="$850K" color="#FFEBEE" />
        </Row>
      </Container>

      {/* Lead Management Section */}
      <Container fluid style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h5 style={{ fontWeight: '600', marginBottom: '0' }}>Lead Management</h5>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Form.Control type="text" placeholder="Search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '200px', borderRadius: '4px', border: '1px solid #dee2e6', padding: '0.5rem 0.75rem' }} />
            <Button variant="warning" onClick={actions.addLead} style={{ backgroundColor: '#FFC107', borderColor: '#FFC107', color: 'black', fontWeight: '600', padding: '0.5rem 1rem', fontSize: '14px', borderRadius: '6px' }}>
              <FaPlus style={{ marginRight: '0.5rem' }} /> Add Lead
            </Button>
            <Button variant="outline-secondary" onClick={actions.exportLeads} style={{ borderRadius: '4px', padding: '0.5rem 1rem', fontSize: '14px' }}>
              <FaDownload /> Export
            </Button>
          </div>
        </div>

        {/* Lead Cards */}
        <Row className="g-3">
          {leads.map(lead => <LeadCard key={lead.id} lead={lead} />)}
        </Row>
      </Container>

      {/* AI Insights & Recommendations */}
      <Container fluid style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h5 style={{ fontWeight: '600', marginBottom: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaChartLine style={{ color: '#1976D2' }} /> AI Insights & Recommendations
          </h5>
          <Button variant="link" onClick={actions.viewAllInsights} style={{ color: '#6c757d', fontWeight: '600', textDecoration: 'none', fontSize: '14px' }}>
            View All
          </Button>
        </div>

        <Row className="g-3">
          {insights.map(insight => <InsightCard key={insight.id} insight={insight} />)}
        </Row>
      </Container>

      {/* Add/Edit Lead Modal */}
      <Modal show={show.addModal || show.editModal} onHide={() => setShow(prev => ({ ...prev, addModal: false, editModal: false }))} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{show.editModal ? 'Edit Lead' : 'Add New Lead'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="leadName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" name="name" value={leadForm.name} onChange={actions.formChange} placeholder="Enter lead name" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="leadEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={leadForm.email} onChange={actions.formChange} placeholder="Enter email address" />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="leadPhone">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control type="text" name="phone" value={leadForm.phone} onChange={actions.formChange} placeholder="Enter phone number" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="leadValue">
                  <Form.Label>Estimated Value</Form.Label>
                  <Form.Control type="text" name="estimatedValue" value={leadForm.estimatedValue} onChange={actions.formChange} placeholder="Enter estimated value" />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="leadSource">
                  <Form.Label>Source</Form.Label>
                  <Form.Control type="text" name="source" value={leadForm.source} onChange={actions.formChange} placeholder="Enter lead source" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="leadAssigned">
                  <Form.Label>Assigned To</Form.Label>
                  <Form.Control type="text" name="assignedTo" value={leadForm.assignedTo} onChange={actions.formChange} placeholder="Enter assigned person" />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={12}>
                <Form.Group controlId="leadNextAction">
                  <Form.Label>Next Action</Form.Label>
                  <Form.Control type="text" name="nextAction" value={leadForm.nextAction} onChange={actions.formChange} placeholder="Enter next action" />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3" controlId="leadNotes">
              <Form.Label>Notes</Form.Label>
              <Form.Control as="textarea" rows={3} name="notes" value={leadForm.notes} onChange={actions.formChange} placeholder="Enter notes" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(prev => ({ ...prev, addModal: false, editModal: false }))}>
            Cancel
          </Button>
          <Button variant="primary" onClick={actions.saveLead}>
            {show.editModal ? 'Update Lead' : 'Save Lead'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Lead Details Modal */}
      <Modal show={show.detailsModal} onHide={() => setShow(prev => ({ ...prev, detailsModal: false }))} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Lead Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedLead && (
            <>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Name:</strong> {selectedLead.name}</p>
                  <p><strong>Email:</strong> {selectedLead.email}</p>
                  <p><strong>Phone:</strong> {selectedLead.phone}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Estimated Value:</strong> {selectedLead.estimatedValue}</p>
                  <p><strong>Source:</strong> {selectedLead.source}</p>
                  <p><strong>Assigned To:</strong> {selectedLead.assignedTo}</p>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={12}>
                  <p><strong>Next Action:</strong> {selectedLead.nextAction}</p>
                  <p><strong>Notes:</strong> {selectedLead.notes}</p>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Status:</strong> <Badge bg="warning">{selectedLead.status}</Badge></p>
                </Col>
                <Col md={6}>
                  <p><strong>Stage:</strong> <Badge bg="light" style={{color: '#673AB7', border: '1px solid #673AB7'}}>{selectedLead.stage}</Badge></p>
                </Col>
              </Row>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(prev => ({ ...prev, detailsModal: false }))}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Insight Details Modal */}
      <Modal show={show.insightModal} onHide={() => setShow(prev => ({ ...prev, insightModal: false }))} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInsight && (
            <>
              <div className="mb-3">
                <Badge bg={selectedInsight.status === 'HIGH' ? 'danger' : selectedInsight.status === 'MEDIUM' ? 'success' : 'secondary'}>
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
          <Button variant="secondary" onClick={() => setShow(prev => ({ ...prev, insightModal: false }))}>
            Close
          </Button>
          <Button variant="primary" onClick={actions.completeInsight}>
            {selectedInsight?.action}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LeadManagement;