import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Alert } from 'react-bootstrap';
import { FaDollarSign, FaExclamationTriangle, FaFileAlt, FaMoneyBillWave, FaChartLine, FaWallet, FaCalendar, FaTimes, FaCalculator, FaArrowDown } from 'react-icons/fa';
import { AiOutlineWarning, AiOutlineCheckCircle, AiOutlineFileText } from 'react-icons/ai';

const TaxGst = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationVariant, setNotificationVariant] = useState("success");
  const [showGstReturnModal, setShowGstReturnModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [showAllInsightsModal, setShowAllInsightsModal] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [dateRange, setDateRange] = useState("Today"); // Added for date range selector
  const [gstFormData, setGstFormData] = useState({
    filingPeriod: "Q4 2024",
    businessNumber: "123456789",
    reportType: "Standard",
    filingFrequency: "Quarterly"
  });

  const insights = [
    {
      type: 'Quality Risk',
      severity: 'HIGH',
      description: 'Weather conditions may impact concrete',
      action: 'View Details',
      icon: <AiOutlineWarning size={18} color="#FF5722" />,
      severityBg: '#ffcdd2',
      severityColor: '#d32f2f',
      details: 'Weather forecasts indicate potential rain in the next 48 hours which may affect concrete pouring for Johnson project. Consider rescheduling or implementing protective measures.'
    },
    {
      type: 'Deposits',
      severity: 'MEDIUM',
      description: '$245k in client deposits expected',
      action: 'Process',
      icon: <AiOutlineCheckCircle size={18} color="#4CAF50" />,
      severityBg: '#dcedc8',
      severityColor: '#388e3c',
      details: 'Three clients have indicated they will be making deposits totaling $245,000 by the end of this week. Ensure proper tracking and allocation to respective projects.'
    },
    {
      type: 'Documents',
      severity: 'NEW',
      description: '3 permit applications require',
      action: 'Review',
      icon: <AiOutlineFileText size={18} color="#2196F3" />,
      severityBg: '#bbdefb',
      severityColor: '#1976d2',
      details: 'Building permit applications for Smith, Williams, and Davis projects require review before submission to the municipal office by Friday.'
    }
  ];

  const handleShowNotification = (message, variant = "success") => {
    setNotificationMessage(message);
    setNotificationVariant(variant);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleGenerateGstReturn = () => setShowGstReturnModal(true);
  
  const handleSubmitGstReturn = () => {
    handleShowNotification("GST Return generated successfully!");
    setShowGstReturnModal(false);
  };

  const handleDownloadTaxReport = () => handleShowNotification("Tax report is being downloaded...");
  const handleCraOnline = () => handleShowNotification("Opening CRA Online in a new window...");
  const handleViewAllInsights = () => setShowAllInsightsModal(true);

  const handleInsightAction = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  const handleCompleteInsightAction = () => {
    handleShowNotification(`${selectedInsight.action} completed successfully!`);
    setShowInsightModal(false);
  };

  const handleGstFormChange = (e) => {
    const { name, value } = e.target;
    setGstFormData({ ...gstFormData, [name]: value });
  };

  // Added handler for date range change
  const handleDateRangeChange = (e) => {
    setDateRange(e.target.value);
    handleShowNotification(`Date range changed to: ${e.target.value}`);
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', backgroundColor: '#f8f9fa', padding: '20px' }}>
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

      {/* Header Section - Updated to match previous components */}
      <div className="d-flex justify-content-between align-items-center py-3 px-3 px-md-4 mb-3"
           style={{
             backgroundColor: '#FFF8E1',
             border: '1px solid #FFE082',
             borderRadius: '8px'
           }}>
        <div className="d-flex align-items-center gap-2">
          <FaCalculator style={{ color: '#FF6F00' }} />
          <span className="fw-bold" style={{ color: '#333' }}>Bookkeeper Dashboard</span>
        </div>
        <div className="d-flex align-items-center gap-3">
          <select 
            className="form-select form-select-sm" 
            value={dateRange}
            onChange={handleDateRangeChange}
            style={{
              maxWidth: '150px',
              fontSize: '14px'
            }}>
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
          <FaArrowDown style={{ color: '#757575', cursor: 'pointer' }} />
        </div>
      </div>

      {/* Stats Cards Row */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaDollarSign size={20} color="#4CAF50" />, title: "Outstanding AR", value: "$72,250" },
          { icon: <FaExclamationTriangle size={20} color="#FF5722" />, title: "Overdue Invoices", value: "8" },
          { icon: <FaFileAlt size={20} color="#2196F3" />, title: "Pending Bills", value: "15" },
          { icon: <FaMoneyBillWave size={20} color="#673AB7" />, title: "Cash on Hand", value: "$158,750" },
          { icon: <FaChartLine size={20} color="#E91E63" />, title: "Monthly Revenue", value: "$420,000", trend: "up" },
          { icon: <FaWallet size={20} color="#795548" />, title: "Monthly Expenses", value: "$185,000", trend: "down" }
        ].map((item, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={2}>
            <Card style={{
              backgroundColor: '#f8f9fa',
              border: 'none',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              borderRadius: '8px',
              padding: '16px',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <div style={{
                  backgroundColor: '#ffffff',
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #e0e0e0'
                }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: '#666', fontWeight: '500' }}>{item.title}</div>
                </div>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#333' }}>
                {item.value}
                {item.trend && (
                  <span style={{
                    marginLeft: '8px',
                    fontSize: '14px',
                    color: item.trend === 'up' ? '#4CAF50' : '#F44336'
                  }}>
                    {item.trend === 'up' ? '↑' : '↓'}
                  </span>
                )}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* GST/HST Tax Management Section */}
      <Card style={{
        backgroundColor: '#fff',
        border: '1px solid #dee2e6',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        marginBottom: '20px',
        padding: '20px'
      }}>
        <h6 style={{ fontWeight: '600', color: '#333', marginBottom: '16px' }}>GST/HST Tax Management</h6>
        
        <Row className="g-3 mb-3">
          <Col xs={12} md={6}>
            <div style={{
              backgroundColor: '#e8f5e9',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid #c8e6c9',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div style={{ fontSize: '14px', color: '#2E7D32', fontWeight: '500' }}>GST Collected</div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#2E7D32' }}>$24,378</div>
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div style={{
              backgroundColor: '#fff3e0',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid #ffe0b2',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div style={{ fontSize: '14px', color: '#EF6C00', fontWeight: '500' }}>GST Owed</div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#EF6C00' }}>$18,250</div>
            </div>
          </Col>
        </Row>

        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '16px',
          borderRadius: '8px',
          border: '1px solid #dee2e6',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ fontSize: '14px', color: '#666', fontWeight: '500', marginBottom: '4px' }}>Current Filing Period</div>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#333' }}>Q4 2024</div>
          </div>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ fontSize: '14px', color: '#666', fontWeight: '500', marginBottom: '4px' }}>Next Filing Date</div>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#333' }}>31/03/2024</div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          gap: '8px',
          marginTop: '16px',
          flexWrap: 'wrap'
        }}>
          <Button 
            variant="warning" 
            onClick={handleGenerateGstReturn}
            style={{
              backgroundColor: '#FFB300',
              borderColor: '#FFB300',
              color: '#333',
              fontWeight: '600',
              padding: '8px 16px',
              fontSize: '14px',
              borderRadius: '6px'
            }}
          >
            Generate GST Return
          </Button>
          <Button 
            variant="outline-secondary" 
            onClick={handleDownloadTaxReport}
            style={{
              borderColor: '#dee2e6',
              color: '#495057',
              fontWeight: '600',
              padding: '8px 16px',
              fontSize: '14px',
              borderRadius: '6px'
            }}
          >
            Download Tax Report
          </Button>
          <Button 
            variant="outline-secondary" 
            onClick={handleCraOnline}
            style={{
              borderColor: '#dee2e6',
              color: '#495057',
              fontWeight: '600',
              padding: '8px 16px',
              fontSize: '14px',
              borderRadius: '6px'
            }}
          >
            CRA Online
          </Button>
        </div>
      </Card>

      {/* AI Insights & Recommendations Section */}
      <Card style={{
        backgroundColor: '#fff',
        border: '1px solid #dee2e6',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        marginBottom: '20px',
        padding: '20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              backgroundColor: '#e3f2fd',
              width: '24px',
              height: '24px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1976d2'
            }}>
              <FaCalendar size={14} />
            </div>
            <h6 style={{ fontWeight: '600', color: '#333', margin: 0 }}>AI Insights & Recommendations</h6>
          </div>
          <Button 
            variant="link" 
            onClick={handleViewAllInsights}
            style={{
              color: '#1976d2',
              textDecoration: 'none',
              fontWeight: '500',
              padding: '0',
              fontSize: '14px'
            }}
          >
            View All
          </Button>
        </div>

        <Row className="g-3">
          {insights.map((item, index) => (
            <Col key={index} xs={12} md={4}>
              <div style={{
                backgroundColor: '#f8f9fa',
                border: '1px solid #dee2e6',
                borderRadius: '8px',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  backgroundColor: '#ffffff',
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #dee2e6'
                }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#333' }}>{item.type}</span>
                    <Badge 
                      bg="none" 
                      style={{
                        backgroundColor: item.severityBg,
                        color: item.severityColor,
                        fontSize: '12px',
                        fontWeight: '600',
                        padding: '2px 8px',
                        borderRadius: '4px'
                      }}
                    >
                      {item.severity}
                    </Badge>
                  </div>
                  <div style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>{item.description}</div>
                  <Button 
                    variant="link" 
                    onClick={() => handleInsightAction(item)}
                    style={{
                      color: '#1976d2',
                      textDecoration: 'none',
                      fontWeight: '500',
                      padding: '0',
                      fontSize: '13px'
                    }}
                  >
                    {item.action}
                  </Button>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Card>

      {/* GST Return Modal */}
      <Modal show={showGstReturnModal} onHide={() => setShowGstReturnModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Generate GST Return</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="businessNumber">
                  <Form.Label>Business Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="businessNumber"
                    value={gstFormData.businessNumber}
                    onChange={handleGstFormChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="filingPeriod">
                  <Form.Label>Filing Period</Form.Label>
                  <Form.Control
                    type="text"
                    name="filingPeriod"
                    value={gstFormData.filingPeriod}
                    onChange={handleGstFormChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="reportType">
                  <Form.Label>Report Type</Form.Label>
                  <Form.Select
                    name="reportType"
                    value={gstFormData.reportType}
                    onChange={handleGstFormChange}
                  >
                    <option value="Standard">Standard</option>
                    <option value="Simplified">Simplified</option>
                    <option value="Detailed">Detailed</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="filingFrequency">
                  <Form.Label>Filing Frequency</Form.Label>
                  <Form.Select
                    name="filingFrequency"
                    value={gstFormData.filingFrequency}
                    onChange={handleGstFormChange}
                  >
                    <option value="Annual">Annual</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Monthly">Monthly</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="gstCollected">
                  <Form.Label>GST Collected</Form.Label>
                  <Form.Control
                    type="text"
                    value="$24,378"
                    readOnly
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="gstOwed">
                  <Form.Label>GST Owed</Form.Label>
                  <Form.Control
                    type="text"
                    value="$18,250"
                    readOnly
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={12}>
                <Form.Group controlId="netTax">
                  <Form.Label>Net Tax</Form.Label>
                  <Form.Control
                    type="text"
                    value="$6,128"
                    readOnly
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowGstReturnModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitGstReturn}>
            Generate Return
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Individual Insight Detail Modal */}
      <Modal show={showInsightModal} onHide={() => setShowInsightModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.type}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInsight && (
            <>
              <div className="d-flex align-items-center mb-3">
                {selectedInsight.icon}
                <h5 className="ms-2 mb-0">{selectedInsight.type}</h5>
                <Badge 
                  className="ms-2"
                  style={{
                    backgroundColor: selectedInsight.severityBg,
                    color: selectedInsight.severityColor
                  }}
                >
                  {selectedInsight.severity}
                </Badge>
              </div>
              <p className="mb-3">{selectedInsight.description}</p>
              <p>{selectedInsight.details}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleCompleteInsightAction}>
            {selectedInsight?.action}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* All Insights Modal */}
      <Modal show={showAllInsightsModal} onHide={() => setShowAllInsightsModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>All AI Insights & Recommendations</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {insights.map((item, index) => (
            <div key={index} className="mb-4">
              <div className="d-flex align-items-center mb-2">
                <div className="me-2">{item.icon}</div>
                <h5 className="mb-0">{item.type}</h5>
                <Badge 
                  className="ms-2"
                  style={{
                    backgroundColor: item.severityBg,
                    color: item.severityColor
                  }}
                >
                  {item.severity}
                </Badge>
              </div>
              <p className="mb-2">{item.description}</p>
              <p className="mb-2">{item.details}</p>
              <Button 
                variant="link" 
                className="p-0"
                onClick={() => {
                  setSelectedInsight(item);
                  setShowAllInsightsModal(false);
                  setShowInsightModal(true);
                }}
              >
                {item.action}
              </Button>
              {index < insights.length - 1 && <hr />}
            </div>
          ))}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAllInsightsModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TaxGst;