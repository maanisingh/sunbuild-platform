import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, Modal, Alert } from 'react-bootstrap';
import { FaClipboardList, FaFileAlt, FaCalendarCheck, FaCheckCircle, FaClock, FaUsers, FaPlus, FaComment, FaEye, FaExclamationTriangle, FaDollarSign, FaFolder, FaChevronDown, FaInfoCircle } from 'react-icons/fa';

const DashboardStats = () => {
  // State for modals
  const [showCreateOrder, setShowCreateOrder] = useState(false);
  const [showRespond, setShowRespond] = useState(false);
  const [showViewDetails, setShowViewDetails] = useState(false);
  const [showViewAll, setShowViewAll] = useState(false);
  const [showQualityRisk, setShowQualityRisk] = useState(false);
  const [showDeposits, setShowDeposits] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const [showStatDetails, setShowStatDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedStat, setSelectedStat] = useState(null);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  
  // State for form inputs
  const [orderForm, setOrderForm] = useState({
    title: '',
    location: '',
    client: '',
    description: '',
    budgetImpact: ''
  });
  
  const [responseForm, setResponseForm] = useState({
    response: ''
  });

  // Handle stats card click
  const handleStatClick = (stat) => {
    setSelectedStat(stat);
    setShowStatDetails(true);
  };

  // Handle form input changes
  const handleOrderFormChange = (e) => {
    const { name, value } = e.target;
    setOrderForm(prev => ({ ...prev, [name]: value }));
  };

  const handleResponseFormChange = (e) => {
    const { name, value } = e.target;
    setResponseForm(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submissions
  const handleCreateOrderSubmit = (e) => {
    e.preventDefault();
    console.log('Creating order:', orderForm);
    setAlertMessage('Change order created successfully!');
    setShowSuccessAlert(true);
    setShowCreateOrder(false);
    // Reset form
    setOrderForm({
      title: '',
      location: '',
      client: '',
      description: '',
      budgetImpact: ''
    });
  };

  const handleResponseSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting response to order:', selectedOrder, responseForm);
    setAlertMessage('Response submitted successfully!');
    setShowSuccessAlert(true);
    setShowRespond(false);
    // Reset form
    setResponseForm({ response: '' });
  };

  // Handle deposit actions
  const handleSendReminder = (client) => {
    setAlertMessage(`Reminder sent to ${client}`);
    setShowSuccessAlert(true);
  };

  const handleMarkAsPaid = (client) => {
    setAlertMessage(`${client} marked as paid`);
    setShowSuccessAlert(true);
  };

  // Handle document actions
  const handleViewDocument = (document) => {
    setAlertMessage(`Opening ${document}...`);
    setShowSuccessAlert(true);
  };

  const handleApproveDocument = (document) => {
    setAlertMessage(`${document} approved successfully!`);
    setShowSuccessAlert(true);
  };

  // Handle quality risk acknowledgment
  const handleAcknowledgeRisk = () => {
    setAlertMessage('Quality risk acknowledged and mitigation plan activated');
    setShowSuccessAlert(true);
    setShowQualityRisk(false);
  };

  return (
    <Container fluid style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Success Alert */}
      {showSuccessAlert && (
        <Alert variant="success" onClose={() => setShowSuccessAlert(false)} dismissible>
          {alertMessage}
        </Alert>
      )}

      {/* Header Section */}
      <div style={{
        backgroundColor: '#FFF8E1',
        borderRadius: '8px',
        padding: '12px 16px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            backgroundColor: '#9C27B0',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '16px'
          }}>
            P
          </div>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Project Management</span>
        </div>
        <div style={{
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <FaChevronDown style={{ fontSize: '12px', color: '#666' }} />
        </div>
      </div>

      {/* Stats Cards Section */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaClipboardList size={24} color="#4CAF50" />, title: "Active To-Dos", count: "23", details: "5 high priority, 8 medium, 10 low priority" },
          { icon: <FaFileAlt size={24} color="#FF9800" />, title: "Pending RFIs", count: "8", details: "3 awaiting client response, 5 awaiting contractor response" },
          { icon: <FaCalendarCheck size={24} color="#4CAF50" />, title: "Today's Task", count: "12", details: "4 meetings, 5 inspections, 3 deadlines" },
          { icon: <FaCheckCircle size={24} color="#2196F3" />, title: "Completed", count: "45", details: "12 completed this week, 33 completed previously" },
          { icon: <FaClock size={24} color="#9C27B0" />, title: "Milestones", count: "5", details: "2 completed, 2 in progress, 1 upcoming" },
          { icon: <FaUsers size={24} color="#607D8B" />, title: "Team Members", count: "15", details: "8 on-site, 5 remote, 2 on leave" }
        ].map((item, index) => (
          <Col key={index} xs={6} sm={4} md={2}>
            <Card style={{
              border: 'none',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center',
              backgroundColor: 'white',
              cursor: 'pointer'
            }} onClick={() => handleStatClick(item)}>
              <div style={{ marginBottom: '8px' }}>{item.icon}</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>{item.title}</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{item.count}</div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Change Orders Section */}
      {/* <Card style={{
        border: 'none',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h5 style={{ margin: 0, fontWeight: '600' }}>Change Orders</h5>
          <Button variant="warning" size="sm" onClick={() => setShowCreateOrder(true)} style={{
            backgroundColor: '#FFC107',
            borderColor: '#FFC107',
            color: 'black',
            fontWeight: '600',
            padding: '4px 12px',
            fontSize: '14px'
          }}>
            <FaPlus size={12} style={{ marginRight: '4px' }} /> Create Change Order
          </Button>
        </div>

        <Card style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '12px'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Add Smart Home Package</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>South Shore Estates - Unit 12</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>Client: Johnson Family</div>
              <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                Need clarification on electrical requirements for kitchen island outlets and lighting.
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <div style={{ color: '#4CAF50', fontWeight: '600', fontSize: '14px' }}>+$8,500</div>
              <Badge bg="secondary" style={{
                backgroundColor: 'white',
                color: '#333',
                border: '1px solid #ddd',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                Pending Approval
              </Badge>
            </div>
          </div>

          <div style={{
            backgroundColor: '#FFF8E1',
            padding: '12px',
            borderRadius: '6px',
            marginBottom: '12px'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '4px' }}>Impact:</div>
            <div style={{ fontSize: '14px' }}>Schedule: +3 days, Budget: +$8,500</div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '12px'
          }}>
            <div style={{ fontSize: '12px', color: '#666' }}>
              Submitted: 10/01/2024 • 0 responses
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button variant="outline-secondary" size="sm" onClick={() => {
                setSelectedOrder("Order 1");
                setShowRespond(true);
              }} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaComment size={14} /> Respond
              </Button>
              <Button variant="outline-secondary" size="sm" onClick={() => {
                setSelectedOrder("Order 1");
                setShowViewDetails(true);
              }} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaEye size={14} />
              </Button>
            </div>
          </div>
        </Card>

         <Card style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '12px'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Add Smart Home Package</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>South Shore Estates - Unit 12</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>Client: Johnson Family</div>
              <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                Need clarification on electrical requirements for kitchen island outlets and lighting.
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <div style={{ color: '#4CAF50', fontWeight: '600', fontSize: '14px' }}>+$8,500</div>
              <Badge bg="secondary" style={{
                backgroundColor: 'white',
                color: '#333',
                border: '1px solid #ddd',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                Pending Approval
              </Badge>
            </div>
          </div>

          <div style={{
            backgroundColor: '#FFF8E1',
            padding: '12px',
            borderRadius: '6px',
            marginBottom: '12px'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '4px' }}>Impact:</div>
            <div style={{ fontSize: '14px' }}>Schedule: +3 days, Budget: +$8,500</div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '12px'
          }}>
            <div style={{ fontSize: '12px', color: '#666' }}>
              Submitted: 10/01/2024 • 0 responses
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button variant="outline-secondary" size="sm" onClick={() => {
                setSelectedOrder("Order 2");
                setShowRespond(true);
              }} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaComment size={14} /> Respond
              </Button>
              <Button variant="outline-secondary" size="sm" onClick={() => {
                setSelectedOrder("Order 2");
                setShowViewDetails(true);
              }} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaEye size={14} />
              </Button>
            </div>
          </div>
        </Card>
      </Card> */}

      {/* AI Insights & Recommendations Section */}
      {/* <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px'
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
      </Row> */}

      {/* Create Change Order Modal */}
      <Modal show={showCreateOrder} onHide={() => setShowCreateOrder(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Change Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleCreateOrderSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Order Title</Form.Label>
              <Form.Control 
                type="text" 
                name="title"
                value={orderForm.title}
                onChange={handleOrderFormChange}
                placeholder="Enter order title" 
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control 
                type="text" 
                name="location"
                value={orderForm.location}
                onChange={handleOrderFormChange}
                placeholder="Enter location" 
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Client</Form.Label>
              <Form.Control 
                type="text" 
                name="client"
                value={orderForm.client}
                onChange={handleOrderFormChange}
                placeholder="Enter client name" 
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3}
                name="description"
                value={orderForm.description}
                onChange={handleOrderFormChange}
                placeholder="Enter description" 
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Budget Impact</Form.Label>
              <Form.Control 
                type="text" 
                name="budgetImpact"
                value={orderForm.budgetImpact}
                onChange={handleOrderFormChange}
                placeholder="Enter budget impact" 
                required
              />
            </Form.Group>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowCreateOrder(false)}>
                Close
              </Button>
              <Button variant="primary" type="submit">
                Create Order
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Respond Modal */}
      <Modal show={showRespond} onHide={() => setShowRespond(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Respond to Change Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Order:</strong> {selectedOrder}</p>
          <Form onSubmit={handleResponseSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Your Response</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={4}
                name="response"
                value={responseForm.response}
                onChange={handleResponseFormChange}
                placeholder="Enter your response" 
                required
              />
            </Form.Group>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowRespond(false)}>
                Close
              </Button>
              <Button variant="primary" type="submit">
                Submit Response
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>

      {/* View Details Modal */}
      <Modal show={showViewDetails} onHide={() => setShowViewDetails(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Change Order Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Order:</strong> {selectedOrder}</p>
          <p><strong>Title:</strong> Add Smart Home Package</p>
          <p><strong>Location:</strong> South Shore Estates - Unit 12</p>
          <p><strong>Client:</strong> Johnson Family</p>
          <p><strong>Description:</strong> Need clarification on electrical requirements for kitchen island outlets and lighting.</p>
          <p><strong>Budget Impact:</strong> +$8,500</p>
          <p><strong>Status:</strong> Pending Approval</p>
          <p><strong>Submitted:</strong> 10/01/2024</p>
          <div className="mt-3">
            <Button variant="primary" className="me-2">Approve</Button>
            <Button variant="danger">Reject</Button>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewDetails(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* View All Modal */}
      <Modal show={showViewAll} onHide={() => setShowViewAll(false)}>
        <Modal.Header closeButton>
          <Modal.Title>All AI Insights & Recommendations</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h6>Quality Risk</h6>
          <p>Weather conditions may impact concrete pouring schedule. Consider rescheduling or implementing protective measures.</p>
          
          <h6 className="mt-3">Deposits</h6>
          <p>$245k in client deposits expected this week. Follow up with clients for timely payments.</p>
          
          <h6 className="mt-3">Documents</h6>
          <p>3 permit applications require review and submission before deadline.</p>
          
          <h6 className="mt-3">Schedule Update</h6>
          <p>Project timeline adjusted due to material delivery delays.</p>
          
          <h6 className="mt-3">Budget Alert</h6>
          <p>Electrical work is 15% over budget. Review contractor invoices.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewAll(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Quality Risk Modal */}
      <Modal show={showQualityRisk} onHide={() => setShowQualityRisk(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Quality Risk Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h6>Weather Impact Assessment</h6>
          <p><strong>Risk Level:</strong> HIGH</p>
          <p><strong>Affected Areas:</strong> Concrete pouring, exterior work</p>
          <p><strong>Forecast:</strong> Rain expected for next 3 days</p>
          <p><strong>Recommendations:</strong></p>
          <ul>
            <li>Delay concrete pouring by 4 days</li>
            <li>Prepare protective covers for exposed materials</li>
            <li>Reschedule exterior painting</li>
          </ul>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowQualityRisk(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAcknowledgeRisk}>
            Acknowledge
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Deposits Modal */}
      <Modal show={showDeposits} onHide={() => setShowDeposits(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Process Deposits</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h6>Pending Client Deposits</h6>
          <p><strong>Total Expected:</strong> $245,000</p>
          
          <div className="mb-3">
            <p><strong>Johnson Family:</strong> $85,000 - Due: 10/15/2024</p>
            <Button 
              variant="outline-primary" 
              size="sm" 
              className="me-2"
              onClick={() => handleSendReminder("Johnson Family")}
            >
              Send Reminder
            </Button>
            <Button 
              variant="outline-success" 
              size="sm"
              onClick={() => handleMarkAsPaid("Johnson Family")}
            >
              Mark as Paid
            </Button>
          </div>
          
          <div className="mb-3">
            <p><strong>Smith Residence:</strong> $120,000 - Due: 10/18/2024</p>
            <Button 
              variant="outline-primary" 
              size="sm" 
              className="me-2"
              onClick={() => handleSendReminder("Smith Residence")}
            >
              Send Reminder
            </Button>
            <Button 
              variant="outline-success" 
              size="sm"
              onClick={() => handleMarkAsPaid("Smith Residence")}
            >
              Mark as Paid
            </Button>
          </div>
          
          <div className="mb-3">
            <p><strong>Davis Project:</strong> $40,000 - Due: 10/20/2024</p>
            <Button 
              variant="outline-primary" 
              size="sm" 
              className="me-2"
              onClick={() => handleSendReminder("Davis Project")}
            >
              Send Reminder
            </Button>
            <Button 
              variant="outline-success" 
              size="sm"
              onClick={() => handleMarkAsPaid("Davis Project")}
            >
              Mark as Paid
            </Button>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeposits(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Documents Modal */}
      <Modal show={showDocuments} onHide={() => setShowDocuments(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Review Documents</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h6>Permit Applications Requiring Review</h6>
          
          <div className="mb-3">
            <p><strong>Electrical Permit - Unit 12</strong></p>
            <p>Submitted: 10/10/2024 | Status: Pending Review</p>
            <Button 
              variant="outline-primary" 
              size="sm" 
              className="me-2"
              onClick={() => handleViewDocument("Electrical Permit - Unit 12")}
            >
              View Document
            </Button>
            <Button 
              variant="outline-success" 
              size="sm"
              onClick={() => handleApproveDocument("Electrical Permit - Unit 12")}
            >
              Approve
            </Button>
          </div>
          
          <div className="mb-3">
            <p><strong>Plumbing Permit - Unit 8</strong></p>
            <p>Submitted: 10/11/2024 | Status: Pending Review</p>
            <Button 
              variant="outline-primary" 
              size="sm" 
              className="me-2"
              onClick={() => handleViewDocument("Plumbing Permit - Unit 8")}
            >
              View Document
            </Button>
            <Button 
              variant="outline-success" 
              size="sm"
              onClick={() => handleApproveDocument("Plumbing Permit - Unit 8")}
            >
              Approve
            </Button>
          </div>
          
          <div className="mb-3">
            <p><strong>HVAC Permit - Unit 15</strong></p>
            <p>Submitted: 10/12/2024 | Status: Pending Review</p>
            <Button 
              variant="outline-primary" 
              size="sm" 
              className="me-2"
              onClick={() => handleViewDocument("HVAC Permit - Unit 15")}
            >
              View Document
            </Button>
            <Button 
              variant="outline-success" 
              size="sm"
              onClick={() => handleApproveDocument("HVAC Permit - Unit 15")}
            >
              Approve
            </Button>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDocuments(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Stat Details Modal */}
      <Modal show={showStatDetails} onHide={() => setShowStatDetails(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedStat?.title} Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Total Count:</strong> {selectedStat?.count}</p>
          <p><strong>Details:</strong> {selectedStat?.details}</p>
          <div className="mt-3">
            <Button variant="primary" className="me-2">View All</Button>
            <Button variant="outline-primary">Export Report</Button>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowStatDetails(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default DashboardStats;