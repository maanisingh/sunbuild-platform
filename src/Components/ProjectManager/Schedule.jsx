import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal } from 'react-bootstrap';
import { FaClipboardList, FaClock, FaCalendarCheck, FaCheckCircle, FaUsers, FaPlus, FaTimes } from 'react-icons/fa';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { MdWarning } from 'react-icons/md';

const Schedule = () => {
  // State for modals
  const [showProjectMenu, setShowProjectMenu] = useState(false);
  const [showScheduleView, setShowScheduleView] = useState(false);
  const [showAllInsights, setShowAllInsights] = useState(false);
  const [showQualityRisk, setShowQualityRisk] = useState(false);
  const [showDeposits, setShowDeposits] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const [selectedStat, setSelectedStat] = useState(null);
  const [showStatDetails, setShowStatDetails] = useState(false);

  // Handle project menu toggle
  const handleProjectMenuToggle = () => {
    setShowProjectMenu(!showProjectMenu);
  };

  // Handle stat card click
  const handleStatClick = (stat) => {
    setSelectedStat(stat);
    setShowStatDetails(true);
  };

  // Handle insight actions
  const handleInsightAction = (action) => {
    if (action === 'View Details') {
      setShowQualityRisk(true);
    } else if (action === 'Process') {
      setShowDeposits(true);
    } else if (action === 'Review') {
      setShowDocuments(true);
    }
  };

  return (
    <Container fluid className="p-3" style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Header Section */}
      <div style={{
        backgroundColor: '#FFF8E1',
        padding: '12px 20px',
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid #ECECEC',
        position: 'relative'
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
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            P
          </div>
          <span style={{ fontWeight: '600', fontSize: '14px', color: '#333' }}>Project Management</span>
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
        onClick={handleProjectMenuToggle}
        >
          <svg width="12" height="12" fill="#666" viewBox="0 0 16 16">
            <path d="M7.25 11.75L4.5 9l-1 1L7 13.5 11 9.5l-1-1z"/>
          </svg>
        </div>
        
        {/* Project Menu Dropdown */}
        {showProjectMenu && (
          <div style={{
            position: 'absolute',
            top: '100%',
            right: '0',
            marginTop: '8px',
            backgroundColor: 'white',
            border: '1px solid #ECECEC',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            width: '200px',
            zIndex: 1000
          }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #ECECEC', cursor: 'pointer' }}>Dashboard</div>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #ECECEC', cursor: 'pointer' }}>Schedule</div>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #ECECEC', cursor: 'pointer' }}>Tasks</div>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #ECECEC', cursor: 'pointer' }}>Team</div>
            <div style={{ padding: '12px 16px', cursor: 'pointer' }}>Settings</div>
          </div>
        )}
      </div>

      {/* Stats Cards Row */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaClipboardList size={24} color="#2196F3" />, label: "Active To-Dos", value: "23", details: "5 high priority, 8 medium, 10 low" },
          { icon: <FaClock size={24} color="#FF9800" />, label: "Pending RFIs", value: "8", details: "3 awaiting client response, 5 awaiting contractor" },
          { icon: <FaCalendarCheck size={24} color="#4CAF50" />, label: "Today's Task", value: "12", details: "4 meetings, 5 inspections, 3 deadlines" },
          { icon: <FaCheckCircle size={24} color="#2196F3" />, label: "Completed", value: "45", details: "12 completed this week, 33 completed previously" },
          { icon: <FaClock size={24} color="#9C27B0" />, label: "Milestones", value: "5", details: "2 completed, 2 in progress, 1 upcoming" },
          { icon: <FaUsers size={24} color="#673AB7" />, label: "Team Members", value: "15", details: "8 on-site, 5 remote, 2 on leave" }
        ].map((item, index) => (
          <Col xs={6} sm={4} md={2} key={index}>
            <Card 
              style={{
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                padding: '16px',
                textAlign: 'center',
                transition: 'transform 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              onClick={() => handleStatClick(item)}
            >
              <div style={{ marginBottom: '12px' }}>{item.icon}</div>
              <div style={{ fontSize: '12px', color: '#666', fontWeight: '500' }}>{item.label}</div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#333', marginTop: '4px' }}>{item.value}</div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Main Content Card */}
      <Card 
        style={{
          borderRadius: '16px',
          border: '1px solid #ECECEC',
          padding: '24px',
          marginBottom: '24px',
          minHeight: '400px'
        }}
      >
        <h6 style={{ fontWeight: '600', marginBottom: '20px', color: '#333' }}>Client Selections Management</h6>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '300px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '48px',
            color: '#666',
            marginBottom: '16px'
          }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
              <rect x="3" y="4" width="18" height="16" rx="2" ry="2"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          
          <h5 style={{ fontWeight: '600', marginBottom: '8px', color: '#333' }}>Schedule Management</h5>
          <p style={{ color: '#666', marginBottom: '20px', maxWidth: '400px' }}>
            Gantt charts, milestones, and timeline management
          </p>
          
          <Button 
            variant="warning" 
            style={{
              backgroundColor: '#FFC107',
              borderColor: '#FFC107',
              color: '#333',
              fontWeight: '600',
              padding: '8px 20px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onClick={() => setShowScheduleView(true)}
          >
            <FaPlus size={14} /> Open Schedule View
          </Button>
        </div>
      </Card>

      {/* AI Insights Section */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              backgroundColor: '#E3F2FD',
              width: '20px',
              height: '20px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1976D2',
              fontSize: '12px'
            }}>
              A
            </div>
            <h6 style={{ fontWeight: '600', marginBottom: '0', color: '#333' }}>AI Insights & Recommendations</h6>
          </div>
          <button 
            style={{
              background: 'none',
              border: 'none',
              color: '#1976D2',
              fontWeight: '500',
              fontSize: '14px',
              cursor: 'pointer'
            }}
            onClick={() => setShowAllInsights(true)}
          >
            View All
          </button>
        </div>

        <Row className="g-3">
          {[
            {
              type: 'Quality Risk',
              severity: 'HIGH',
              message: 'Weather conditions may impact contract',
              action: 'View Details',
              icon: <MdWarning size={18} color="#FF5722" />,
              badgeColor: '#FFCDD2'
            },
            {
              type: 'Deposits',
              severity: 'MEDIUM',
              message: '$245k in client deposits expected',
              action: 'Process',
              icon: <IoDocumentTextOutline size={18} color="#4CAF50" />,
              badgeColor: '#E8F5E9'
            },
            {
              type: 'Documents',
              severity: 'NEW',
              message: '3 permit applications require',
              action: 'Review',
              icon: <IoDocumentTextOutline size={18} color="#2196F3" />,
              badgeColor: '#E3F2FD'
            }
          ].map((item, index) => (
            <Col xs={12} sm={6} md={4} key={index}>
              <div style={{
                border: '1px solid #ECECEC',
                borderRadius: '8px',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: '#FFFFFF',
                transition: 'box-shadow 0.2s ease'
              }}>
                <div style={{
                  backgroundColor: item.badgeColor,
                  padding: '4px 8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {item.icon}
                  <span style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: item.severity === 'HIGH' ? '#FF5722' : item.severity === 'MEDIUM' ? '#4CAF50' : '#2196F3'
                  }}>
                    {item.severity}
                  </span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '14px', fontWeight: '500', color: '#333', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.message}
                  </div>
                </div>
                <button 
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#1976D2',
                    fontWeight: '500',
                    fontSize: '14px',
                    cursor: 'pointer',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    transition: 'background-color 0.2s ease'
                  }}
                  onClick={() => handleInsightAction(item.action)}
                >
                  {item.action}
                </button>
              </div>
            </Col>
          ))}
        </Row>
      </div>

      {/* Schedule View Modal */}
      <Modal show={showScheduleView} onHide={() => setShowScheduleView(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Schedule Management</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div style={{ height: '400px', backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h5>Gantt Chart View</h5>
            <p>Interactive project timeline and milestone tracking</p>
            <div style={{ width: '100%', height: '300px', backgroundColor: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p>Gantt chart would be displayed here</p>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowScheduleView(false)}>
            Close
          </Button>
          <Button variant="primary">Export Schedule</Button>
        </Modal.Footer>
      </Modal>

      {/* Stat Details Modal */}
      <Modal show={showStatDetails} onHide={() => setShowStatDetails(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedStat?.label} Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStat && (
            <div>
              <p><strong>Total:</strong> {selectedStat.value}</p>
              <p><strong>Details:</strong> {selectedStat.details}</p>
              <div style={{ marginTop: '20px' }}>
                <Button variant="primary" className="me-2">View All</Button>
                <Button variant="outline-primary">Export Report</Button>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowStatDetails(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* All Insights Modal */}
      <Modal show={showAllInsights} onHide={() => setShowAllInsights(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>All AI Insights & Recommendations</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="list-group">
            <div className="list-group-item">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">Quality Risk</h5>
                  <p className="mb-1">Weather conditions may impact concrete</p>
                  <span className="badge bg-danger">High</span>
                </div>
                <Button variant="outline-primary">View Details</Button>
              </div>
            </div>
            <div className="list-group-item">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">Deposits</h5>
                  <p className="mb-1">$245k in client deposits expected</p>
                  <span className="badge bg-success">Medium</span>
                </div>
                <Button variant="outline-primary">Process</Button>
              </div>
            </div>
            <div className="list-group-item">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">Documents</h5>
                  <p className="mb-1">3 permit applications require</p>
                  <span className="badge bg-info">New</span>
                </div>
                <Button variant="outline-primary">Review</Button>
              </div>
            </div>
            <div className="list-group-item">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">Schedule Update</h5>
                  <p className="mb-1">Project timeline adjusted due to material delivery delays</p>
                  <span className="badge bg-warning">Medium</span>
                </div>
                <Button variant="outline-primary">View Details</Button>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAllInsights(false)}>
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
          <h5>Weather Impact Assessment</h5>
          <p><strong>Risk Level:</strong> High</p>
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
          <Button variant="primary">Acknowledge</Button>
        </Modal.Footer>
      </Modal>

      {/* Deposits Modal */}
      <Modal show={showDeposits} onHide={() => setShowDeposits(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Process Deposits</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h5>Pending Client Deposits</h5>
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
          <h5>Permit Applications Requiring Review</h5>
          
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

export default Schedule;