import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Table, Navbar, Nav, Dropdown, OverlayTrigger, Tooltip, Modal, Alert } from 'react-bootstrap';
import { FaUser, FaChartLine, FaDollarSign, FaCheck, FaRocket, FaFileAlt, FaPhone, FaEnvelope, FaSms, FaEye, FaEdit, FaSearch, FaDownload, FaPlus, FaChevronDown, FaTimes } from 'react-icons/fa';

const LeadManagement = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationVariant, setNotificationVariant] = useState("success");
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [showLeadDetailsModal, setShowLeadDetailsModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [newLead, setNewLead] = useState({
    name: "",
    email: "",
    phone: "",
    estimatedValue: "",
    source: "",
    assignedTo: "",
    nextAction: "",
    notes: ""
  });

  const handleShowNotification = (message, variant = "success") => {
    setNotificationMessage(message);
    setNotificationVariant(variant);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleAddLead = () => {
    setShowAddLeadModal(true);
  };

  const handleSaveLead = () => {
    handleShowNotification("New lead added successfully!");
    setNewLead({
      name: "",
      email: "",
      phone: "",
      estimatedValue: "",
      source: "",
      assignedTo: "",
      nextAction: "",
      notes: ""
    });
    setShowAddLeadModal(false);
  };

  const handleExportLeads = () => {
    handleShowNotification("Exporting leads data...");
  };

  const handleLeadAction = (action, lead) => {
    setSelectedLead(lead);
    if (action === "view") {
      setShowLeadDetailsModal(true);
    } else if (action === "edit") {
      handleShowNotification(`Opening edit form for ${lead.name}`);
    } else if (action === "call") {
      handleShowNotification(`Initiating call to ${lead.phone}`);
    } else if (action === "email") {
      handleShowNotification(`Opening email client for ${lead.email}`);
    } else if (action === "sms") {
      handleShowNotification(`Opening SMS client for ${lead.phone}`);
    }
  };

  const handleInsightAction = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  const handleViewAllInsights = () => {
    handleShowNotification("Opening all insights view...");
  };

  const handleLeadFormChange = (e) => {
    const { name, value } = e.target;
    setNewLead({ ...newLead, [name]: value });
  };

  const leads = [
    {
      id: 1,
      name: "Robert & Maria Chen",
      email: "robert.chen@mail.com",
      phone: "(604) 55-0123",
      estimatedValue: "$675,000",
      source: "Website",
      assignedTo: "Sarah Johnson",
      nextAction: "Site Visit Scheduled",
      notes: "Looking for custom waterfront home. Budget confirmed.",
      status: "Hot Lead",
      stage: "Proposal"
    },
    {
      id: 2,
      name: "Robert & Maria Chen",
      email: "robert.chen@mail.com",
      phone: "(604) 55-0123",
      estimatedValue: "$675,000",
      source: "Website",
      assignedTo: "Sarah Johnson",
      nextAction: "Site Visit Scheduled",
      notes: "Looking for custom waterfront home. Budget confirmed.",
      status: "Hot Lead",
      stage: "Proposal"
    }
  ];

  const insights = [
    {
      id: 1,
      title: "Quality Risk",
      status: "HIGH",
      description: "Weather conditions may impact concrete",
      details: "Weather forecasts indicate potential rain in the next 48 hours which may affect concrete pouring for Johnson project. Consider rescheduling or implementing protective measures.",
      action: "View Details"
    },
    {
      id: 2,
      title: "Deposits",
      status: "MEDIUM",
      description: "$245k in client deposits expected",
      details: "Three clients have indicated they will be making deposits totaling $245,000 by end of this week. Ensure proper tracking and allocation to respective projects.",
      action: "Process"
    },
    {
      id: 3,
      title: "Documents",
      status: "NEW",
      description: "Contract signatures require review",
      details: "Building permit applications for Smith, Williams, and Davis projects require review before submission to municipal office by Friday.",
      action: "Review"
    }
  ];

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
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

      {/* Top Navigation Bar */}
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

      {/* Dashboard Stats */}
      <Container fluid style={{ padding: '1rem' }}>
        <Row className="g-3">
          <Col xs={12} sm={6} md={4} lg={2}>
            <Card style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: '#E3F2FD', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                margin: '0 auto 0.5rem',
                color: '#1976D2'
              }}>
                <FaUser />
              </div>
              <h6 style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Total Leads</h6>
              <h4 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '0.25rem' }}>156</h4>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ color: '#28a745', fontSize: '12px' }}>+11.01%</span>
                <FaChartLine style={{ color: '#28a745', fontSize: '10px' }} />
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4} lg={2}>
            <Card style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: '#F3E5F5', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                margin: '0 auto 0.5rem',
                color: '#9C27B0'
              }}>
                <FaFileAlt />
              </div>
              <h6 style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Active Proposals</h6>
              <h4 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '0.25rem' }}>23</h4>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ color: '#28a745', fontSize: '12px' }}>+11.01%</span>
                <FaChartLine style={{ color: '#28a745', fontSize: '10px' }} />
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4} lg={2}>
            <Card style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: '#E8F5E9', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                margin: '0 auto 0.5rem',
                color: '#4CAF50'
              }}>
                <FaRocket />
              </div>
              <h6 style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Conversion Rate</h6>
              <h4 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '0.25rem' }}>68%</h4>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ color: '#28a745', fontSize: '12px' }}>+11.01%</span>
                <FaChartLine style={{ color: '#28a745', fontSize: '10px' }} />
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4} lg={2}>
            <Card style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: '#FFF3E0', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                margin: '0 auto 0.5rem',
                color: '#FF9800'
              }}>
                <FaDollarSign />
              </div>
              <h6 style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Average Deal Size</h6>
              <h4 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '0.25rem' }}>$485K</h4>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ color: '#28a745', fontSize: '12px' }}>+11.01%</span>
                <FaChartLine style={{ color: '#28a745', fontSize: '10px' }} />
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4} lg={2}>
            <Card style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: '#ECEFF1', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                margin: '0 auto 0.5rem',
                color: '#607D8B'
              }}>
                <FaCheck />
              </div>
              <h6 style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Closed Deals</h6>
              <h4 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '0.25rem' }}>12</h4>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ color: '#28a745', fontSize: '12px' }}>+11.01%</span>
                <FaChartLine style={{ color: '#28a745', fontSize: '10px' }} />
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4} lg={2}>
            <Card style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: '#FFEBEE', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                margin: '0 auto 0.5rem',
                color: '#F44336'
              }}>
                <FaChartLine />
              </div>
              <h6 style={{ fontSize: '12px', color: '#6c757d', marginBottom: '0.25rem' }}>Revenue</h6>
              <h4 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '0.25rem' }}>$850K</h4>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ color: '#28a745', fontSize: '12px' }}>+11.01%</span>
                <FaChartLine style={{ color: '#28a745', fontSize: '10px' }} />
              </div>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Lead Management Section */}
      <Container fluid style={{ padding: '1rem' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '1rem',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}>
          <h5 style={{ fontWeight: '600', marginBottom: '0' }}>Lead Management</h5>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Form.Control 
              type="text" 
              placeholder="Search" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ 
                width: '200px', 
                borderRadius: '4px', 
                border: '1px solid #dee2e6',
                padding: '0.5rem 0.75rem'
              }}
            />
            <Button 
              variant="warning" 
              onClick={handleAddLead}
              style={{ 
                backgroundColor: '#FFC107', 
                borderColor: '#FFC107', 
                color: 'black',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                borderRadius: '4px'
              }}
            >
              <FaPlus style={{ marginRight: '0.5rem' }} /> Add Lead
            </Button>
            <Button 
              variant="outline-secondary" 
              onClick={handleExportLeads}
              style={{ 
                borderRadius: '4px',
                padding: '0.5rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <FaDownload /> Export
            </Button>
          </div>
        </div>

        {/* Lead Cards */}
        <Row className="g-3">
          {leads.map((lead, index) => (
            <Col xs={12} key={index}>
              <Card style={{ 
                backgroundColor: 'white', 
                borderRadius: '8px', 
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
                padding: '1rem',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%', 
                    backgroundColor: '#9C27B0', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '16px'
                  }}>
                    R
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '600', fontSize: '14px' }}>{lead.name}</div>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>{lead.email} | {lead.phone}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Badge bg="warning" style={{ 
                      fontSize: '12px', 
                      fontWeight: '600', 
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px'
                    }}>
                      {lead.status}
                    </Badge>
                    <Badge bg="light" style={{ 
                      fontSize: '12px', 
                      fontWeight: '600', 
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      color: '#673AB7',
                      border: '1px solid #673AB7'
                    }}>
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

                <div style={{ 
                  backgroundColor: '#FFF3E0', 
                  padding: '0.75rem', 
                  borderRadius: '4px', 
                  marginBottom: '1rem'
                }}>
                  <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '0.25rem' }}>
                    Next Action: {lead.nextAction}
                  </div>
                  <div style={{ fontSize: '14px' }}>
                    Notes: {lead.notes}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button 
                      variant="outline-secondary" 
                      size="sm" 
                      onClick={() => handleLeadAction("call", lead)}
                      style={{ 
                        borderRadius: '4px',
                        padding: '0.25rem 0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '12px'
                      }}
                    >
                      <FaPhone /> Call
                    </Button>
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      onClick={() => handleLeadAction("email", lead)}
                      style={{ 
                        borderRadius: '4px',
                        padding: '0.25rem 0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '12px'
                      }}
                    >
                      <FaEnvelope /> Email
                    </Button>
                    <Button 
                      variant="outline-dark" 
                      size="sm" 
                      onClick={() => handleLeadAction("sms", lead)}
                      style={{ 
                        borderRadius: '4px',
                        padding: '0.25rem 0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '12px'
                      }}
                    >
                      <FaSms /> SMS
                    </Button>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button 
                      variant="outline-secondary" 
                      size="sm" 
                      onClick={() => handleLeadAction("view", lead)}
                      style={{ 
                        borderRadius: '4px',
                        padding: '0.25rem 0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <FaEye />
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      size="sm" 
                      onClick={() => handleLeadAction("edit", lead)}
                      style={{ 
                        borderRadius: '4px',
                        padding: '0.25rem 0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <FaEdit />
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* AI Insights & Recommendations */}
      <Container fluid style={{ padding: '1rem' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '1rem'
        }}>
          <h5 style={{ fontWeight: '600', marginBottom: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaChartLine style={{ color: '#1976D2' }} />
            AI Insights & Recommendations
          </h5>
          <Button 
            variant="link" 
            onClick={handleViewAllInsights}
            style={{ 
              color: '#6c757d', 
              fontWeight: '600',
              textDecoration: 'none',
              fontSize: '14px'
            }}
          >
            View All
          </Button>
        </div>

        <Row className="g-3">
          {insights.map((insight, index) => (
            <Col xs={12} md={6} lg={4} key={index}>
              <Card style={{ 
                backgroundColor: 'white', 
                borderRadius: '8px', 
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)', 
                padding: '1rem',
                borderLeft: `4px solid ${insight.status === 'HIGH' ? '#dc3545' : insight.status === 'MEDIUM' ? '#4caf50' : '#9c27b0'}`
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <div style={{ 
                    width: '12px', 
                    height: '12px', 
                    borderRadius: '50%', 
                    backgroundColor: insight.status === 'HIGH' ? '#dc3545' : insight.status === 'MEDIUM' ? '#4caf50' : '#9c27b0',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}></div>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: insight.status === 'HIGH' ? '#dc3545' : insight.status === 'MEDIUM' ? '#4caf50' : '#9c27b0' }}>{insight.title}</div>
                  <Badge bg={insight.status === 'HIGH' ? 'danger' : insight.status === 'MEDIUM' ? 'success' : 'secondary'} style={{ 
                    fontSize: '12px', 
                    fontWeight: '600', 
                    padding: '0.15rem 0.3rem',
                    borderRadius: '4px'
                  }}>
                    {insight.status}
                  </Badge>
                </div>
                <div style={{ fontSize: '14px', marginBottom: '0.5rem' }}>
                  {insight.description}
                </div>
                <Button 
                  variant="link" 
                  onClick={() => handleInsightAction(insight)}
                  style={{ 
                    color: '#1976D2', 
                    fontWeight: '600',
                    textDecoration: 'none',
                    fontSize: '12px',
                    padding: '0',
                    marginTop: '0.25rem'
                  }}
                >
                  {insight.action}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Add Lead Modal */}
      <Modal show={showAddLeadModal} onHide={() => setShowAddLeadModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add New Lead</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="leadName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={newLead.name}
                    onChange={handleLeadFormChange}
                    placeholder="Enter lead name"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="leadEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={newLead.email}
                    onChange={handleLeadFormChange}
                    placeholder="Enter email address"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="leadPhone">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="text"
                    name="phone"
                    value={newLead.phone}
                    onChange={handleLeadFormChange}
                    placeholder="Enter phone number"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="leadValue">
                  <Form.Label>Estimated Value</Form.Label>
                  <Form.Control
                    type="text"
                    name="estimatedValue"
                    value={newLead.estimatedValue}
                    onChange={handleLeadFormChange}
                    placeholder="Enter estimated value"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="leadSource">
                  <Form.Label>Source</Form.Label>
                  <Form.Control
                    type="text"
                    name="source"
                    value={newLead.source}
                    onChange={handleLeadFormChange}
                    placeholder="Enter lead source"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="leadAssigned">
                  <Form.Label>Assigned To</Form.Label>
                  <Form.Control
                    type="text"
                    name="assignedTo"
                    value={newLead.assignedTo}
                    onChange={handleLeadFormChange}
                    placeholder="Enter assigned person"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={12}>
                <Form.Group controlId="leadNextAction">
                  <Form.Label>Next Action</Form.Label>
                  <Form.Control
                    type="text"
                    name="nextAction"
                    value={newLead.nextAction}
                    onChange={handleLeadFormChange}
                    placeholder="Enter next action"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3" controlId="leadNotes">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={newLead.notes}
                onChange={handleLeadFormChange}
                placeholder="Enter notes"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddLeadModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveLead}>
            Save Lead
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Lead Details Modal */}
      <Modal show={showLeadDetailsModal} onHide={() => setShowLeadDetailsModal(false)} centered size="lg">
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
          <Button variant="secondary" onClick={() => setShowLeadDetailsModal(false)}>
            Close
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
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => {
            handleShowNotification(`Action taken: ${selectedInsight?.action}`);
            setShowInsightModal(false);
          }}>
            Take Action
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LeadManagement;