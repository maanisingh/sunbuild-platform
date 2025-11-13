import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Alert } from 'react-bootstrap';
import { FaUsers, FaFileAlt, FaRocket, FaMoneyBillWave, FaCheck, FaChartLine, FaPhone, FaEnvelope, FaUser, FaCalendar, FaExclamationTriangle, FaFolder, FaPlay, FaTimes } from 'react-icons/fa';

const Activities = () => {
  // State management
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalData, setModalData] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', variant: 'success' });
  const [activities, setActivities] = useState([
    {
      id: 1,
      icon: <FaPhone size={16} color="#64B5F6" />,
      title: "Follow-up call with Chen Family",
      time: "2 hours ago",
      status: "Positive response, site visit scheduled",
      button: "Call Client",
      details: "The Chen family expressed interest in our premium package. They confirmed availability for a site visit this Saturday at 10 AM."
    },
    {
      id: 2,
      icon: <FaEnvelope size={16} color="#4CAF50" />,
      title: "Proposal sent to Wilson Estate",
      time: "4 hours ago",
      status: "Delivered and opened",
      button: "Email Client",
      details: "Proposal for custom home design was sent. Email tracking shows it was opened 3 times and forwarded to their architect."
    },
    {
      id: 3,
      icon: <FaUser size={16} color="#7E57C2" />,
      title: "Initial consultation with Thompson",
      time: "1 day ago",
      status: "Budget confirmed, needs qualified",
      button: "Schedule Meeting",
      details: "Initial meeting went well. Budget confirmed at $450K. Need to qualify their financing options before proceeding."
    },
    {
      id: 4,
      icon: <FaUser size={16} color="#7E57C2" />,
      title: "Proposal presentation to Parker Development",
      time: "2 hours ago",
      status: "Positive response, site visit scheduled",
      button: "Schedule Meeting",
      details: "Parker Development team liked our proposal. They want to discuss timeline and budget adjustments in person."
    },
    {
      id: 5,
      icon: <FaPhone size={16} color="#64B5F6" />,
      title: "Discovery call with new lead - Johnson Family",
      time: "3 hours ago",
      status: "Qualified lead, budget confirmed",
      button: "Call Client",
      details: "Johnson Family is looking for a 4-bedroom home. Budget confirmed at $380K. Ready to move to next stage."
    },
    {
      id: 6,
      icon: <FaPhone size={16} color="#64B5F6" />,
      title: "Contract sent to Wilson Estate",
      time: "4 days ago",
      status: "Under legal review",
      button: "Email Client",
      details: "Contract documents sent to their legal team. Expected feedback by end of week."
    }
  ]);

  const [insights, setInsights] = useState([
    {
      id: 1,
      icon: <FaExclamationTriangle size={14} color="#FF5722" />,
      label: "Quality Risk",
      badge: "HIGH",
      description: "Weather conditions may impact concrete",
      action: "View Details",
      bgColor: "#FFEBEE",
      badgeColor: "#FF5722",
      details: "Weather forecasts indicate potential rain in the next 48 hours which may affect concrete pouring for Johnson project. Consider rescheduling or implementing protective measures.",
      recommendations: ["Check weather forecast daily", "Prepare protective coverings", "Schedule backup concrete delivery"]
    },
    {
      id: 2,
      icon: <FaMoneyBillWave size={14} color="#4CAF50" />,
      label: "Deposits",
      badge: "MEDIUM",
      description: "$240k in client deposits expected",
      action: "Process",
      bgColor: "#E8F5E9",
      badgeColor: "#4CAF50",
      details: "Three clients have indicated they will be making deposits totaling $240,000 by the end of this week. Ensure proper tracking and allocation to respective projects.",
      recommendations: ["Verify bank account information", "Send deposit reminders", "Update project budgets"]
    },
    {
      id: 3,
      icon: <FaFolder size={14} color="#607D8B" />,
      label: "Documents",
      badge: "NEW",
      description: "3 permit applications require",
      action: "Review",
      bgColor: "#E3F2FD",
      badgeColor: "#607D8B",
      details: "Building permit applications for Smith, Williams, and Davis projects require review before submission to municipal office by Friday.",
      recommendations: ["Check application completeness", "Verify all signatures", "Schedule submission"]
    }
  ]);

  // Utility functions
  const showNotification = (message, variant = 'success') => {
    setNotification({ show: true, message, variant });
    setTimeout(() => setNotification(prev => ({ ...prev, show: false })), 3000);
  };

  const openModal = (type, data = null) => {
    setModalType(type);
    setModalData(data);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setModalData(null);
  };

  // Event handlers
  const handleMetricClick = (metric) => {
    openModal('metric', metric);
    showNotification(`Opening details for ${metric.title}`);
  };

  const handleActivityAction = (activity) => {
    if (activity.button === "Call Client") {
      openModal('call', activity);
      showNotification(`Initiating call to ${activity.title}`);
    } else if (activity.button === "Email Client") {
      openModal('email', activity);
      showNotification(`Opening email client for ${activity.title}`);
    } else if (activity.button === "Schedule Meeting") {
      openModal('meeting', activity);
      showNotification(`Opening calendar to schedule meeting with ${activity.title}`);
    }
  };

  const handleInsightAction = (insight) => {
    openModal('insight', insight);
    showNotification(`Opening details for ${insight.label}`);
  };

  const handleViewAllInsights = () => {
    showNotification("Opening all insights view...");
  };

  const handleDropdownClick = () => {
    showNotification("Opening user menu...");
  };

  // Modal content renderer
  const renderModalContent = () => {
    switch(modalType) {
      case 'metric':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{modalData?.title} Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="mb-3">
                <h5>Current Value: {modalData?.value}</h5>
                <p>Growth: <span style={{ color: '#4CAF50' }}>{modalData?.growth}</span></p>
                <p>Trend: <span style={{ color: '#4CAF50' }}>{modalData?.trend}</span></p>
              </div>
              <div className="d-flex gap-2">
                <Button variant="primary">View Detailed Report</Button>
                <Button variant="outline-secondary">Export Data</Button>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
            </Modal.Footer>
          </>
        );
      
      case 'call':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>Call Client</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="mb-3">
                <h5>{modalData?.title}</h5>
                <p>{modalData?.status}</p>
                <p><strong>Time:</strong> {modalData?.time}</p>
              </div>
              <div className="d-flex gap-2">
                <Button variant="primary">Initiate Call</Button>
                <Button variant="outline-secondary">Schedule Call</Button>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
            </Modal.Footer>
          </>
        );
      
      case 'email':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>Email Client</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="mb-3">
                <h5>{modalData?.title}</h5>
                <p>{modalData?.status}</p>
                <p><strong>Time:</strong> {modalData?.time}</p>
              </div>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control type="text" defaultValue={`Re: ${modalData?.title}`} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={4} defaultValue={`Hi, regarding ${modalData?.title}...`} />
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Cancel</Button>
              <Button variant="primary">Send Email</Button>
            </Modal.Footer>
          </>
        );
      
      case 'meeting':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>Schedule Meeting</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="mb-3">
                <h5>{modalData?.title}</h5>
                <p>{modalData?.status}</p>
                <p><strong>Time:</strong> {modalData?.time}</p>
              </div>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Time</Form.Label>
                  <Form.Control type="time" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control type="text" placeholder="Enter meeting location" />
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Cancel</Button>
              <Button variant="primary">Schedule Meeting</Button>
            </Modal.Footer>
          </>
        );
      
      case 'insight':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{modalData?.label}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="mb-3">
                <Badge bg={modalData?.badgeColor} className="mb-2">{modalData?.badge}</Badge>
                <p>{modalData?.description}</p>
                <hr />
                <p>{modalData?.details}</p>
                <h6>Recommendations:</h6>
                <ul>
                  {modalData?.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
              <Button variant="primary" onClick={() => {
                showNotification(`Taking action: ${modalData?.action}`);
                closeModal();
              }}>
                {modalData?.action}
              </Button>
            </Modal.Footer>
          </>
        );
      
      default:
        return null;
    }
  };

  return (
    <Container fluid style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Notification */}
      {notification.show && (
        <Alert 
          variant={notification.variant} 
          className="position-fixed" 
          style={{ 
            top: '20px', 
            right: '20px', 
            zIndex: 1000, 
            minWidth: '300px' 
          }}
          onClose={() => setNotification(prev => ({ ...prev, show: false }))}
          dismissible
        >
          {notification.message}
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
          justifyContent: 'center',
          cursor: 'pointer'
        }} onClick={handleDropdownClick}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>

      {/* Metrics Cards */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaUsers size={20} color="#64B5F6" />, title: "Total Leads", value: "156", growth: "+11.01%", trend: "↑" },
          { icon: <FaFileAlt size={20} color="#7E57C2" />, title: "Active Proposals", value: "23", growth: "+11.01%", trend: "↑" },
          { icon: <FaRocket size={20} color="#4CAF50" />, title: "Conversion Rate", value: "68%", growth: "+11.01%", trend: "↑" },
          { icon: <FaMoneyBillWave size={20} color="#FF9800" />, title: "Average Deal Size", value: "$485K", growth: "+11.01%", trend: "↑" },
          { icon: <FaCheck size={20} color="#607D8B" />, title: "Closed Deals", value: "12", growth: "+11.01%", trend: "↑" },
          { icon: <FaChartLine size={20} color="#FF5722" />, title: "Revenue", value: "$850K", growth: "+11.01%", trend: "↑" }
        ].map((item, index) => (
          <Col key={index} xs={6} sm={4} md={2}>
            <Card style={{
              border: 'none',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              padding: '15px',
              backgroundColor: '#FAFAFA',
              cursor: 'pointer'
            }} onClick={() => handleMetricClick(item)}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{
                  backgroundColor: '#F5F5F5',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '10px'
                }}>
                  {item.icon}
                </div>
              </div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>{item.title}</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>{item.value}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                <span style={{ fontSize: '12px', color: '#4CAF50' }}>{item.growth}</span>
                <span style={{ fontSize: '14px', color: '#4CAF50' }}>{item.trend}</span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Sales Activities & Communications */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '12px', 
        padding: '20px', 
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)', 
        marginBottom: '20px' 
      }}>
        <h5 style={{ 
          fontWeight: '600', 
          color: '#333', 
          marginBottom: '15px',
          fontSize: '14px'
        }}>Sales Activities & Communications</h5>

        {/* Activity Items */}
        {activities.map((activity, index) => (
          <div key={activity.id} style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '12px',
            padding: '15px',
            marginBottom: '15px',
            border: '1px solid #E0E0E0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div style={{
                  backgroundColor: '#F5F5F5',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: '2px'
                }}>
                  {activity.icon}
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{activity.title}</div>
                  <div style={{ fontSize: '12px', color: '#FF5722', marginTop: '4px' }}>{activity.time}</div>
                </div>
              </div>
              <Button 
                variant="outline-secondary" 
                size="sm" 
                style={{
                  fontSize: '12px',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  borderColor: '#E0E0E0',
                  color: '#666'
                }}
                onClick={() => handleActivityAction(activity)}
              >
                {activity.button}
              </Button>
            </div>
            <div style={{
              backgroundColor: '#FFF8E1',
              padding: '10px 12px',
              borderRadius: '8px',
              fontSize: '13px',
              color: '#333'
            }}>
              {activity.status}
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights & Recommendations */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '12px', 
        padding: '20px', 
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h5 style={{ 
            fontWeight: '600', 
            color: '#333', 
            marginBottom: '0',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <FaPlay size={16} color="#607D8B" />
            AI Insights & Recommendations
          </h5>
          <span style={{ fontSize: '12px', color: '#64B5F6', cursor: 'pointer' }} onClick={handleViewAllInsights}>View All</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {insights.map((insight, index) => (
            <div key={insight.id} style={{
              backgroundColor: insight.bgColor,
              borderRadius: '8px',
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              minWidth: '250px',
              flex: '1 1 auto'
            }}>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {insight.icon}
              </div>
              <div style={{ flex: '1', overflow: 'hidden' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: '#333' }}>{insight.label}</span>
                  <Badge 
                    bg="" 
                    style={{
                      backgroundColor: insight.badgeColor,
                      color: 'white',
                      fontSize: '10px',
                      padding: '2px 6px',
                      borderRadius: '4px'
                    }}
                  >
                    {insight.badge}
                  </Badge>
                </div>
                <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px' }}>{insight.description}</div>
                <Button 
                  variant="link" 
                  size="sm" 
                  style={{
                    padding: '0',
                    fontSize: '11px',
                    color: '#64B5F6',
                    textDecoration: 'underline',
                    fontWeight: '500'
                  }}
                  onClick={() => handleInsightAction(insight)}
                >
                  {insight.action}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Universal Modal */}
      <Modal show={showModal} onHide={closeModal} centered>
        {renderModalContent()}
      </Modal>
    </Container>
  );
};

export default Activities;