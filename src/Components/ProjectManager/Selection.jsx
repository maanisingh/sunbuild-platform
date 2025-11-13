import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form } from 'react-bootstrap';
import { FaClipboardList, FaClock, FaCalendarAlt, FaCheckCircle, FaUsers, FaFileAlt, FaExclamationTriangle, FaMoneyBillWave, FaFolder, FaPlus, FaTimes } from 'react-icons/fa';
import { MdOutlineArrowForward } from 'react-icons/md';

const Selection = () => {
  // State for modals
  const [showCreateSelection, setShowCreateSelection] = useState(false);
  const [showViewAllInsights, setShowViewAllInsights] = useState(false);
  const [showQualityRisk, setShowQualityRisk] = useState(false);
  const [showDeposits, setShowDeposits] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const [showProjectMenu, setShowProjectMenu] = useState(false);
  
  // Form states
  const [selectionForm, setSelectionForm] = useState({
    clientName: '',
    project: '',
    dueDate: '',
    notes: ''
  });
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSelectionForm(prev => ({ ...prev, [name]: value }));
  };
  
  const handleCreateSelectionSubmit = (e) => {
    e.preventDefault();
    console.log('Creating selection sheet:', selectionForm);
    // Here you would normally send the data to your backend
    setShowCreateSelection(false);
    // Reset form
    setSelectionForm({
      clientName: '',
      project: '',
      dueDate: '',
      notes: ''
    });
  };

  return (
    <Container fluid style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Top Header */}
      <div style={{
        backgroundColor: '#FFF8E1',
        padding: '10px 15px',
        borderRadius: '6px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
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
            fontSize: '14px'
          }}>
            P
          </div>
          <span style={{ fontWeight: '500', fontSize: '14px' }}>Project Management</span>
        </div>
        <div style={{
          backgroundColor: '#F5F5F5',
          width: '24px',
          height: '24px',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer'
        }}
        onClick={() => setShowProjectMenu(!showProjectMenu)}
        >
          <MdOutlineArrowForward style={{ fontSize: '16px', color: '#757575' }} />
        </div>
      </div>

      {/* Project Menu Dropdown */}
      {showProjectMenu && (
        <div style={{
          position: 'absolute',
          right: '20px',
          top: '70px',
          backgroundColor: 'white',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          borderRadius: '6px',
          padding: '10px',
          zIndex: 1000,
          width: '200px'
        }}>
          <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Dashboard</div>
          <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Projects</div>
          <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Selections</div>
          <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Reports</div>
          <div style={{ padding: '8px 12px', cursor: 'pointer' }}>Settings</div>
        </div>
      )}

      {/* Stats Cards Row */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaClipboardList size={24} color="#4CAF50" />, title: "Active To-Dos", count: "23" },
          { icon: <FaClock size={24} color="#FF9800" />, title: "Pending RFIs", count: "8" },
          { icon: <FaCalendarAlt size={24} color="#4CAF50" />, title: "Today's Task", count: "12" },
          { icon: <FaCheckCircle size={24} color="#4CAF50" />, title: "Completed", count: "45" },
          { icon: <FaClock size={24} color="#9C27B0" />, title: "Milestones", count: "5" },
          { icon: <FaUsers size={24} color="#9C27B0" />, title: "Team Members", count: "15" }
        ].map((item, index) => (
          <Col key={index} xs={6} sm={4} md={2}>
            <Card style={{
              border: 'none',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              borderRadius: '8px',
              padding: '15px',
              textAlign: 'center',
              cursor: 'pointer'
            }}
            onClick={() => console.log(`Clicked on ${item.title}`)}
            >
              <div style={{ marginBottom: '10px' }}>{item.icon}</div>
              <div style={{ fontSize: '12px', color: '#757575', marginBottom: '5px' }}>{item.title}</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#212121' }}>{item.count}</div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Main Content Card */}
      <Card style={{
        border: 'none',
        backgroundColor: '#FFFFFF',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h5 style={{ marginBottom: '30px', fontWeight: '500', color: '#212121' }}>Client Selections Management</h5>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '300px',
          textAlign: 'center'
        }}>
          <FaFileAlt size={64} color="#757575" style={{ marginBottom: '20px' }} />
          <h5 style={{ marginBottom: '10px', fontWeight: '500', color: '#212121' }}>Selections Dashboard</h5>
          <p style={{ marginBottom: '20px', color: '#757575', maxWidth: '400px' }}>
            Track client selections for finishes, fixtures, and upgrades
          </p>
          <Button 
            variant="warning" 
            style={{
              backgroundColor: '#FFC107',
              borderColor: '#FFC107',
              color: '#212121',
              fontWeight: '500',
              padding: '8px 16px',
              borderRadius: '4px'
            }}
            onClick={() => setShowCreateSelection(true)}
          >
            <FaPlus style={{ marginRight: '8px' }} /> Create Selection Sheet
          </Button>
        </div>
      </Card>

      {/* AI Insights Section */}
      <div style={{ marginTop: '20px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaExclamationTriangle size={16} color="#4CAF50" />
            <span style={{ fontWeight: '500', fontSize: '14px', color: '#212121' }}>AI Insights & Recommendations</span>
          </div>
          <button 
            style={{
              background: 'none',
              border: 'none',
              color: '#2196F3',
              fontSize: '14px',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
            onClick={() => setShowViewAllInsights(true)}
          >
            View All
          </button>
        </div>

        <Row className="g-3">
          {[
            {
              icon: <FaExclamationTriangle size={16} color="#FF5722" />,
              label: "Quality Risk",
              severity: "HIGH",
              text: "Weather conditions may impact concrete",
              action: "View Details",
              onClick: () => setShowQualityRisk(true)
            },
            {
              icon: <FaMoneyBillWave size={16} color="#4CAF50" />,
              label: "Deposits",
              severity: "MEDIUM",
              text: "$245k in client deposits expected",
              action: "Process",
              onClick: () => setShowDeposits(true)
            },
            {
              icon: <FaFolder size={16} color="#2196F3" />,
              label: "Documents",
              severity: "NEW",
              text: "3 permit applications require",
              action: "Review",
              onClick: () => setShowDocuments(true)
            }
          ].map((item, index) => (
            <Col key={index} xs={12} sm={6} md={4}>
              <Card style={{
                border: '1px solid #E0E0E0',
                borderRadius: '6px',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <div style={{ flexShrink: 0 }}>{item.icon}</div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '500', color: '#212121' }}>{item.label}</span>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: '500',
                      color: item.severity === 'HIGH' ? '#FF5722' : item.severity === 'MEDIUM' ? '#4CAF50' : '#2196F3',
                      backgroundColor: item.severity === 'HIGH' ? '#FFEBEE' : item.severity === 'MEDIUM' ? '#E8F5E9' : '#E3F2FD',
                      padding: '2px 6px',
                      borderRadius: '4px'
                    }}>
                      {item.severity}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#757575', marginBottom: '4px' }}>{item.text}</div>
                  <button 
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#2196F3',
                      fontSize: '12px',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                    onClick={item.onClick}
                  >
                    {item.action}
                  </button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Create Selection Sheet Modal */}
      <Modal show={showCreateSelection} onHide={() => setShowCreateSelection(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Selection Sheet</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleCreateSelectionSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Client Name</Form.Label>
              <Form.Control 
                type="text" 
                name="clientName"
                value={selectionForm.clientName}
                onChange={handleInputChange}
                placeholder="Enter client name" 
                required 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Project</Form.Label>
              <Form.Control 
                type="text" 
                name="project"
                value={selectionForm.project}
                onChange={handleInputChange}
                placeholder="Enter project name" 
                required 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control 
                type="date" 
                name="dueDate"
                value={selectionForm.dueDate}
                onChange={handleInputChange}
                required 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3}
                name="notes"
                value={selectionForm.notes}
                onChange={handleInputChange}
                placeholder="Enter any additional notes" 
              />
            </Form.Group>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowCreateSelection(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Create Selection Sheet
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>

      {/* View All Insights Modal */}
      <Modal show={showViewAllInsights} onHide={() => setShowViewAllInsights(false)}>
        <Modal.Header closeButton>
          <Modal.Title>All AI Insights & Recommendations</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <h6>Quality Risk</h6>
            <p>Weather conditions may impact concrete pouring schedule. Consider rescheduling or implementing protective measures.</p>
          </div>
          <div className="mb-3">
            <h6>Deposits</h6>
            <p>$245k in client deposits expected this week. Follow up with clients for timely payments.</p>
          </div>
          <div className="mb-3">
            <h6>Documents</h6>
            <p>3 permit applications require review and submission before deadline.</p>
          </div>
          <div className="mb-3">
            <h6>Schedule Update</h6>
            <p>Project timeline adjusted due to material delivery delays.</p>
          </div>
          <div className="mb-3">
            <h6>Budget Alert</h6>
            <p>Electrical work is 15% over budget. Review contractor invoices.</p>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewAllInsights(false)}>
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
          <Button variant="primary" onClick={() => setShowQualityRisk(false)}>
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
            <Button variant="outline-primary" size="sm" className="me-2">Send Reminder</Button>
            <Button variant="outline-success" size="sm">Mark as Paid</Button>
          </div>
          
          <div className="mb-3">
            <p><strong>Smith Residence:</strong> $120,000 - Due: 10/18/2024</p>
            <Button variant="outline-primary" size="sm" className="me-2">Send Reminder</Button>
            <Button variant="outline-success" size="sm">Mark as Paid</Button>
          </div>
          
          <div className="mb-3">
            <p><strong>Davis Project:</strong> $40,000 - Due: 10/20/2024</p>
            <Button variant="outline-primary" size="sm" className="me-2">Send Reminder</Button>
            <Button variant="outline-success" size="sm">Mark as Paid</Button>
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
            <Button variant="outline-primary" size="sm" className="me-2">View Document</Button>
            <Button variant="outline-success" size="sm">Approve</Button>
          </div>
          
          <div className="mb-3">
            <p><strong>Plumbing Permit - Unit 8</strong></p>
            <p>Submitted: 10/11/2024 | Status: Pending Review</p>
            <Button variant="outline-primary" size="sm" className="me-2">View Document</Button>
            <Button variant="outline-success" size="sm">Approve</Button>
          </div>
          
          <div className="mb-3">
            <p><strong>HVAC Permit - Unit 15</strong></p>
            <p>Submitted: 10/12/2024 | Status: Pending Review</p>
            <Button variant="outline-primary" size="sm" className="me-2">View Document</Button>
            <Button variant="outline-success" size="sm">Approve</Button>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDocuments(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Selection;