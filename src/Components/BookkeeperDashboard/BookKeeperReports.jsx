import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert, Modal } from 'react-bootstrap';
import { FaDollarSign, FaExclamationTriangle, FaFileAlt, FaMoneyBillWave, FaChartLine, FaCalculator, FaEye, FaDownload, FaPlus, FaInfoCircle, FaCheck, FaClock, FaArrowUp, FaArrowDown, FaQuestionCircle, FaTimes } from 'react-icons/fa';

const BookKeeperReports = () => {
  const [showCreateInvoiceModal, setShowCreateInvoiceModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  
  const reports = [
    {
      id: 1,
      title: "Profit & Loss Statement",
      period: "January 2024",
      status: "Ready",
      statusType: "success",
      generated: "2024-01-31",
      content: "This report shows your company's revenues, expenses, and profits for January 2024. Total revenue: $420,000, Total expenses: $185,000, Net profit: $235,000."
    },
    {
      id: 2,
      title: "Balance Sheet",
      period: "January 2024",
      status: "Ready",
      statusType: "success",
      generated: "2024-01-31",
      content: "This report provides a snapshot of your company's financial position as of January 31, 2024. Total assets: $850,000, Total liabilities: $350,000, Equity: $500,000."
    },
    {
      id: 3,
      title: "Cash Flow Statement",
      period: "Q4 2023",
      status: "Ready",
      statusType: "success",
      generated: "2024-01-31",
      content: "This report shows the movement of cash in and out of your company during Q4 2023. Operating cash flow: $150,000, Investing cash flow: -$75,000, Financing cash flow: -$25,000."
    },
    {
      id: 4,
      title: "Profit & Loss Statement",
      period: "January 2024",
      status: "Generating",
      statusType: "primary",
      generated: "In Progress",
      content: "This report is currently being generated and will be available soon."
    }
  ];

  const insights = [
    {
      id: 1,
      title: "Quality Risk",
      type: "HIGH",
      icon: <FaExclamationTriangle color="#FF5722" />,
      detail: "Weather conditions may impact concrete",
      content: "Detailed analysis of weather conditions shows a 75% chance of rain in the next 48 hours. This could significantly impact concrete curing time for the foundation work scheduled this week. Recommended actions: 1) Delay concrete pouring by 2 days, 2) Prepare waterproof covers for the site, 3) Reschedule related tasks.",
      action: "View Details"
    },
    {
      id: 2,
      title: "Deposits",
      type: "MEDIUM",
      icon: <FaMoneyBillWave color="#4CAF50" />,
      detail: "$245k in client deposits expected",
      content: "Three clients have pending deposits totaling $245,000. Johnson Family ($85,000) - Kitchen renovation, Brown Estate ($120,000) - Exterior work, Smith Residence ($40,000) - Bathroom remodel. All deposits are overdue by 5-7 days. Recommended actions: 1) Send payment reminders, 2) Follow up with phone calls, 3) Offer payment plan options if needed.",
      action: "Process"
    },
    {
      id: 3,
      title: "Documents",
      type: "NEW",
      icon: <FaFileAlt color="#2196F3" />,
      detail: "3 permit applications require review",
      content: "Three permit applications are pending review: 1) Building permit for downtown office renovation (submitted 3 days ago), 2) Electrical permit for residential complex (submitted 5 days ago), 3) Plumbing permit for commercial kitchen (submitted 2 days ago). All applications require your approval before submission to the city.",
      action: "Review"
    }
  ];

  const handleViewReport = (report) => {
    setSelectedReport(report);
    setShowReportModal(true);
  };

  const handleDownloadReport = (report) => {
    setNotificationMessage(`Downloading ${report.title} for ${report.period}`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleCreateInvoice = () => {
    setShowCreateInvoiceModal(true);
  };

  const handleSubmitInvoice = () => {
    setNotificationMessage("Invoice created successfully");
    setShowCreateInvoiceModal(false);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleInsightAction = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  const handleInsightActionComplete = () => {
    setNotificationMessage(`${selectedInsight.action} completed successfully`);
    setShowInsightModal(false);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <Container fluid className="px-3 px-md-4" style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Notification */}
      {showNotification && (
        <Alert 
          variant="success" 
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
        <FaArrowDown style={{ color: '#757575', cursor: 'pointer' }} />
      </div>

      {/* KPI Cards */}
      <Row className="g-3 g-md-4 mb-4">
        {[
          { icon: <FaDollarSign size={24} color="#4CAF50" />, title: "Outstanding AR", value: "$72,250", bg: "#F1F8E9" },
          { icon: <FaExclamationTriangle size={24} color="#FF5722" />, title: "Overdue Invoices", value: "8", bg: "#FFEBEE" },
          { icon: <FaFileAlt size={24} color="#2196F3" />, title: "Pending Bills", value: "15", bg: "#E3F2FD" },
          { icon: <FaMoneyBillWave size={24} color="#795548" />, title: "Cash on Hand", value: "$158,750", bg: "#FBE9E7" },
          { icon: <FaChartLine size={24} color="#E91E63" />, title: "Monthly Revenue", value: "$420,000", bg: "#FCE4EC", trend: <FaArrowUp size={12} color="#4CAF50" style={{ marginLeft: '4px' }} /> },
          { icon: <FaCalculator size={24} color="#607D8B" />, title: "Monthly Expenses", value: "$185,000", bg: "#ECEFF1", trend: <FaArrowDown size={12} color="#F44336" style={{ marginLeft: '4px' }} /> }
        ].map((item, index) => (
          <Col key={index} xs={6} md={4} lg={2}>
            <Card className="h-100 border-0"
                  style={{
                    backgroundColor: item.bg,
                    borderRadius: '12px',
                    padding: '16px'
                  }}>
              <div className="mb-2">
                {item.icon}
              </div>
              <div className="text-muted small mb-1">{item.title}</div>
              <div className="fw-bold" style={{ fontSize: '1.1rem' }}>{item.value}</div>
              {item.trend && <div className="text-end">{item.trend}</div>}
            </Card>
          </Col>
        ))}
      </Row>

      {/* Financial Reports Section */}
      <Card className="mb-4 border-0 shadow-sm"
            style={{
              borderRadius: '12px',
              border: '1px solid #E0E0E0'
            }}>
        <Card.Header className="bg-white border-bottom py-3 px-3 px-md-4"
                     style={{
                       borderBottom: '1px solid #E0E0E0'
                     }}>
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <h5 className="mb-0 fw-bold">Financial Reports</h5>
            <Button variant="warning" size="sm" className="mt-2 mt-md-0 rounded-pill px-3 fw-bold d-flex align-items-center gap-2" onClick={handleCreateInvoice}>
              <FaPlus /> Create Invoice
            </Button>
          </div>
        </Card.Header>
        <Card.Body className="p-3 p-md-4">
          <Row className="g-3">
            {reports.map((report, index) => (
              <Col key={index} xs={12} lg={6}>
                <Card className="h-100 border" style={{ borderRadius: '12px' }}>
                  <div className="p-3">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <div className="fw-bold">{report.title}</div>
                        <div className="text-muted small">{report.period}</div>
                      </div>
                      <Badge bg={report.statusType} className="fs-6">{report.status}</Badge>
                    </div>
                    <hr className="my-2" />
                    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2">
                      <div className="text-muted small">Generated: {report.generated}</div>
                      <div className="d-flex gap-2">
                        <Button variant="outline-secondary" size="sm" className="d-flex align-items-center gap-1" onClick={() => handleViewReport(report)}>
                          <FaEye /> <span className="d-none d-sm-inline">View</span>
                        </Button>
                        <Button variant="outline-secondary" size="sm" className="d-flex align-items-center gap-1" onClick={() => handleDownloadReport(report)}>
                          <FaDownload /> <span className="d-none d-sm-inline">Download</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>

      {/* AI Insights & Recommendations */}
      <Card className="border-0 shadow-sm"
            style={{
              borderRadius: '12px',
              border: '1px solid #E0E0E0'
            }}>
        <Card.Header className="bg-white border-bottom py-3 px-3 px-md-4"
                     style={{
                       borderBottom: '1px solid #E0E0E0'
                     }}>
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <h5 className="mb-0 fw-bold">AI Insights & Recommendations</h5>
            <Button variant="link" className="p-0 text-primary text-decoration-none" onClick={() => handleInsightAction("View All Insights")}>View All</Button>
          </div>
        </Card.Header>
        <Card.Body className="p-3 p-md-4">
          <Row className="g-3">
            {insights.map((insight, index) => (
              <Col xs={12} key={index}>
                <div className="border rounded p-3">
                  <div className="d-flex flex-column flex-md-row align-items-start gap-3">
                    <div className="d-flex align-items-center gap-2">
                      {insight.icon}
                      <span className="fw-bold" style={{ 
                        color: insight.type === 'HIGH' ? '#dc3545' : 
                               insight.type === 'MEDIUM' ? '#198754' : '#0dcaf0' 
                      }}>{insight.title}</span>
                      <Badge bg={
                        insight.type === 'HIGH' ? 'danger' : 
                        insight.type === 'MEDIUM' ? 'success' : 'info'
                      } className="fs-6">{insight.type}</Badge>
                    </div>
                    <div className="flex-grow-1 text-muted small">
                      {insight.detail}
                    </div>
                    <Button variant="link" className="p-0 text-primary text-decoration-none" onClick={() => handleInsightAction(insight)}>{insight.action}</Button>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>

      {/* Report View Modal */}
      <Modal show={showReportModal} onHide={() => setShowReportModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedReport?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedReport && (
            <>
              <div className="mb-3">
                <strong>Period:</strong> {selectedReport.period}
              </div>
              <div className="mb-3">
                <strong>Status:</strong> <Badge bg={selectedReport.statusType}>{selectedReport.status}</Badge>
              </div>
              <div className="mb-3">
                <strong>Generated:</strong> {selectedReport.generated}
              </div>
              <hr />
              <div>
                <strong>Report Content:</strong>
                <p className="mt-2">{selectedReport.content}</p>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowReportModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleDownloadReport(selectedReport)}>
            <FaDownload className="me-2" /> Download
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
                <strong>Type:</strong> <Badge bg={
                  selectedInsight.type === 'HIGH' ? 'danger' : 
                  selectedInsight.type === 'MEDIUM' ? 'success' : 'info'
                }>{selectedInsight.type}</Badge>
              </div>
              <div className="mb-3">
                <strong>Summary:</strong> {selectedInsight.detail}
              </div>
              <hr />
              <div>
                <strong>Details:</strong>
                <p className="mt-2">{selectedInsight.content}</p>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleInsightActionComplete}>
            {selectedInsight?.action}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Create Invoice Modal */}
      <Modal show={showCreateInvoiceModal} onHide={() => setShowCreateInvoiceModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Invoice</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form>
            <div className="mb-3">
              <label htmlFor="clientName" className="form-label">Client Name</label>
              <input type="text" className="form-control" id="clientName" placeholder="Enter client name" />
            </div>
            <div className="mb-3">
              <label htmlFor="projectName" className="form-label">Project</label>
              <input type="text" className="form-control" id="projectName" placeholder="Enter project name" />
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="amount" className="form-label">Amount</label>
                <input type="text" className="form-control" id="amount" placeholder="Enter amount" />
              </div>
              <div className="col-md-6">
                <label htmlFor="dueDate" className="form-label">Due Date</label>
                <input type="date" className="form-control" id="dueDate" />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="description" className="form-label">Description</label>
              <textarea className="form-control" id="description" rows="3" placeholder="Enter invoice description"></textarea>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateInvoiceModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitInvoice}>
            Create Invoice
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default BookKeeperReports;