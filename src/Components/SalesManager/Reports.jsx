import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, Modal, Form, Alert, Button } from 'react-bootstrap';
import { FaUsers, FaFileAlt, FaRocket, FaMoneyBillWave, FaCheck, FaChartLine, FaPlay, FaExclamationTriangle, FaFolder, FaMoneyBill, FaTimes, FaDownload, FaEye, FaPhone, FaEnvelope } from 'react-icons/fa';

const Reports = () => {
  // State management
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalData, setModalData] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', variant: 'success' });
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [showHeaderDropdown, setShowHeaderDropdown] = useState(false);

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
    setSelectedMetric(metric);
    openModal('metric', metric);
    showNotification(`Opening details for ${metric.title}`);
  };

  const handleInsightClick = (insight) => {
    setSelectedInsight(insight);
    openModal('insight', insight);
    showNotification(`Opening details for ${insight.label}`);
  };

  const handleViewAllInsights = () => {
    openModal('allInsights');
  };

  const handleHeaderDropdown = () => {
    setShowHeaderDropdown(!showHeaderDropdown);
  };

  const handleExportReport = (reportType) => {
    showNotification(`Exporting ${reportType} report...`);
  };

  const handleViewFullReport = () => {
    showNotification('Opening full sales performance report...');
  };

  const handleLeadSourceClick = (source) => {
    showNotification(`Viewing details for ${source} leads`);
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
                <p>Growth: <span className="text-success">{modalData?.growth}</span></p>
                <p>Trend: <span className="text-success">{modalData?.trend}</span></p>
              </div>
              <div className="d-flex gap-2">
                <Button variant="primary" onClick={() => handleViewFullReport()}>
                  <FaEye className="me-1" /> View Full Report
                </Button>
                <Button variant="outline-secondary" onClick={() => handleExportReport(modalData?.title)}>
                  <FaDownload className="me-1" /> Export Data
                </Button>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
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
                <h6>Recommendations:</h6>
                <ul>
                  {modalData?.recommendations?.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  )) || <li>No specific recommendations available</li>}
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
      
      case 'allInsights':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>All AI Insights & Recommendations</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="d-flex flex-column gap-3">
                {[
                  {
                    icon: <FaExclamationTriangle size={14} color="#FF5722" />,
                    label: "Quality Risk",
                    badge: "HIGH",
                    description: "Weather conditions may impact concrete",
                    action: "View Details",
                    bgColor: "#FFEBEE",
                    badgeColor: "#FF5722",
                    recommendations: ["Check weather forecast daily", "Prepare protective coverings", "Schedule backup concrete delivery"]
                  },
                  {
                    icon: <FaMoneyBill size={14} color="#4CAF50" />,
                    label: "Deposits",
                    badge: "MEDIUM",
                    description: "$240k in client deposits expected",
                    action: "Process",
                    bgColor: "#E8F5E9",
                    badgeColor: "#4CAF50",
                    recommendations: ["Verify bank account information", "Send deposit reminders", "Update project budgets"]
                  },
                  {
                    icon: <FaFolder size={14} color="#607D8B" />,
                    label: "Documents",
                    badge: "NEW",
                    description: "3 permit applications require",
                    action: "Review",
                    bgColor: "#E3F2FD",
                    badgeColor: "#607D8B",
                    recommendations: ["Check application completeness", "Verify all signatures", "Schedule submission"]
                  }
                ].map((insight, index) => (
                  <Card key={index} className="h-100" style={{ backgroundColor: insight.bgColor }}>
                    <Card.Body className="d-flex align-items-center gap-3">
                      <div className="bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                        {insight.icon}
                      </div>
                      <div className="flex-1">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <strong className="text-dark">{insight.label}</strong>
                          <Badge bg="" style={{ backgroundColor: insight.badgeColor, color: 'white' }}>{insight.badge}</Badge>
                        </div>
                        <p className="mb-2 text-secondary">{insight.description}</p>
                        <Button 
                          variant="link" 
                          className="p-0 text-decoration-none text-primary" 
                          onClick={() => {
                            setModalType('insight');
                            setModalData(insight);
                          }}
                        >
                          {insight.action}
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
            </Modal.Footer>
          </>
        );
      
      default:
        return null;
    }
  };

  return (
    <Container fluid className="p-3" style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Notification */}
      {notification.show && (
        <Alert 
          variant={notification.variant} 
          className="position-fixed top-0 end-0 m-3" 
          style={{ zIndex: 9999 }} 
          dismissible 
          onClose={() => setNotification(prev => ({ ...prev, show: false }))}
        >
          {notification.message}
        </Alert>
      )}

      {/* Header */}
      <div className="bg-warning bg-opacity-10 rounded p-2 mb-3 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-purple text-white rounded d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px', fontSize: '12px' }}>S</div>
          <span className="fw-semibold">Sales Management</span>
        </div>
        <div className="position-relative">
          <div 
            className="bg-light rounded d-flex align-items-center justify-content-center" 
            style={{ width: '24px', height: '24px', cursor: 'pointer' }} 
            onClick={handleHeaderDropdown}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          {showHeaderDropdown && (
            <div className="position-absolute top-100 end-0 bg-white rounded shadow" style={{ zIndex: 100, minWidth: '150px' }}>
              <div className="p-2 cursor-pointer" onClick={() => showNotification("Opening profile...")}>Profile</div>
              <div className="p-2 cursor-pointer" onClick={() => showNotification("Opening settings...")}>Settings</div>
              <div className="p-2 cursor-pointer" onClick={() => showNotification("Logging out...")}>Logout</div>
            </div>
          )}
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
            <Card className="h-100 shadow-sm border-0" style={{ backgroundColor: '#FAFAFA', cursor: 'pointer' }} onClick={() => handleMetricClick(item)}>
              <Card.Body className="d-flex flex-column justify-content-between">
                <div className="d-flex align-items-center mb-2">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '40px', height: '40px' }}>
                    {item.icon}
                  </div>
                </div>
                <div className="small text-secondary mb-1">{item.title}</div>
                <div className="fs-5 fw-bold">{item.value}</div>
                <div className="d-flex justify-content-between align-items-center mt-1">
                  <span className="small text-success">{item.growth}</span>
                  <span className="text-success">{item.trend}</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Main Content Area */}
      <Row className="g-3 mb-4">
        {/* Sales Performance Card */}
        <Col xs={12} lg={6}>
          <Card className="h-100 shadow-sm border-0" style={{ padding: '20px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0 fw-semibold">Sales Performance</h5>
              <Button variant="outline-secondary" size="sm" onClick={() => handleExportReport('Sales Performance')}>
                <FaDownload className="me-1" /> Export
              </Button>
            </div>
            
            {/* Last Month Sales */}
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold small">Last Month Sales</span>
                <span>$1,200,000</span>
              </div>
              <div className="progress mb-1" style={{ height: '8px' }}>
                <div className="progress-bar bg-warning" style={{ width: '71%' }}></div>
                <div className="progress-bar" style={{ width: '29%', backgroundColor: '#9C27B0' }}></div>
              </div>
              <div className="d-flex justify-content-between small text-secondary">
                <span>$850,000</span>
                <span>71% of Target</span>
              </div>
            </div>
            
            {/* Lead Conversion */}
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold small">Lead Conversion</span>
              </div>
              <div className="progress mb-1" style={{ height: '8px' }}>
                <div className="progress-bar bg-warning" style={{ width: '68%' }}></div>
                <div className="progress-bar" style={{ width: '32%', backgroundColor: '#9C27B0' }}></div>
              </div>
              <div className="d-flex justify-content-between small text-secondary">
                <span>Any number</span>
                <span>68% of Target</span>
              </div>
            </div>
            
            {/* Proposal */}
            <div>
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold small">Proposal</span>
              </div>
              <div className="progress mb-1" style={{ height: '8px' }}>
                <div className="progress-bar bg-warning" style={{ width: '50%' }}></div>
                <div className="progress-bar" style={{ width: '50%', backgroundColor: '#9C27B0' }}></div>
              </div>
              <div className="d-flex justify-content-between small text-secondary">
                <span>16</span>
                <span>50% Converted</span>
              </div>
            </div>
          </Card>
        </Col>

        {/* Lead Source Card */}
        <Col xs={12} lg={6}>
          <Card className="h-100 shadow-sm border-0" style={{ padding: '20px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0 fw-semibold">Lead Source</h5>
              <Button variant="outline-secondary" size="sm" onClick={() => handleExportReport('Lead Source')}>
                <FaDownload className="me-1" /> Export
              </Button>
            </div>
            
            <div className="position-relative w-100 d-flex align-items-center justify-content-center" style={{ height: '250px' }}>
              <div className="position-relative" style={{ width: '200px', height: '200px' }}>
                {/* Pie Chart using SVG with exact positioning */}
                <svg width="200" height="200" viewBox="0 0 200 200">
                  {/* Website segment (red) - 12.4% */}
                  <path 
                    d="M100,100 L100,0 A100,100 0 0,1 186.6,50 Z" 
                    fill="#FF5722"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleLeadSourceClick('Website')}
                  />
                  <text x="143" y="75" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                    Website<br/>12.4%
                  </text>
                  
                  {/* Referrals segment (orange) - 12.4% */}
                  <path 
                    d="M100,100 L186.6,50 A100,100 0 0,1 186.6,150 Z" 
                    fill="#FF9800"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleLeadSourceClick('Referrals')}
                  />
                  <text x="143" y="125" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                    Referrals<br/>12.4%
                  </text>
                  
                  {/* Trade shows segment (purple) - 0% detected */}
                  <path 
                    d="M100,100 L186.6,150 A100,100 0 0,1 100,200 Z" 
                    fill="#9C27B0"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleLeadSourceClick('Trade shows')}
                  />
                  <text x="100" y="175" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                    Trade shows<br/>0% detected
                  </text>
                  
                  {/* Social media segment (blue) - 3.1% */}
                  <path 
                    d="M100,100 L100,200 A100,100 0 0,1 13.4,150 Z" 
                    fill="#2196F3"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleLeadSourceClick('Social media')}
                  />
                  <text x="57" y="125" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                    Social media<br/>3.1%
                  </text>
                  
                  {/* Other segment (gray) - 0.8% */}
                  <path 
                    d="M100,100 L13.4,150 A100,100 0 0,1 13.4,50 Z" 
                    fill="#E0E0E0"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleLeadSourceClick('Other')}
                  />
                  <text x="57" y="75" textAnchor="middle" fill="black" fontSize="12" fontWeight="600">
                    Other<br/>0.8%
                  </text>
                </svg>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* AI Insights & Recommendations */}
      <Card className="shadow-sm border-0" style={{ padding: '20px' }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0 fw-semibold d-flex align-items-center gap-2">
            <FaPlay size={16} color="#607D8B" /> AI Insights & Recommendations
          </h5>
          <span className="text-primary cursor-pointer" onClick={handleViewAllInsights}>View All</span>
        </div>

        <div className="d-flex flex-wrap gap-2">
          {[
            {
              icon: <FaExclamationTriangle size={14} color="#FF5722" />,
              label: "Quality Risk",
              badge: "HIGH",
              description: "Weather conditions may impact concrete",
              action: "View Details",
              bgColor: "#FFEBEE",
              badgeColor: "#FF5722",
              recommendations: ["Check weather forecast daily", "Prepare protective coverings", "Schedule backup concrete delivery"]
            },
            {
              icon: <FaMoneyBill size={14} color="#4CAF50" />,
              label: "Deposits",
              badge: "MEDIUM",
              description: "$240k in client deposits expected",
              action: "Process",
              bgColor: "#E8F5E9",
              badgeColor: "#4CAF50",
              recommendations: ["Verify bank account information", "Send deposit reminders", "Update project budgets"]
            },
            {
              icon: <FaFolder size={14} color="#607D8B" />,
              label: "Documents",
              badge: "NEW",
              description: "3 permit applications require",
              action: "Review",
              bgColor: "#E3F2FD",
              badgeColor: "#607D8B",
              recommendations: ["Check application completeness", "Verify all signatures", "Schedule submission"]
            }
          ].map((insight, index) => (
            <div key={index} className="flex-fill" style={{
              backgroundColor: insight.bgColor,
              borderRadius: '8px',
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              minWidth: '250px',
              cursor: 'pointer'
            }} onClick={() => handleInsightClick(insight)}>
              <div className="bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px' }}>
                {insight.icon}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span className="fw-semibold small">{insight.label}</span>
                  <Badge bg="" style={{ backgroundColor: insight.badgeColor, color: 'white', fontSize: '10px' }}>
                    {insight.badge}
                  </Badge>
                </div>
                <div className="small text-secondary mb-1">{insight.description}</div>
                <span className="text-primary text-decoration-none small" style={{ cursor: 'pointer' }}>
                  {insight.action}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Universal Modal */}
      <Modal show={showModal} onHide={closeModal} centered>
        {renderModalContent()}
      </Modal>
    </Container>
  );
};

export default Reports;