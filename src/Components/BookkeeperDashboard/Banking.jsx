import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert, Modal, Table } from 'react-bootstrap';
import { FaDollarSign, FaExclamationTriangle, FaFileInvoiceDollar, FaMoneyBillWave, FaChartLine, FaWallet, FaSync, FaEye, FaInfoCircle, FaTimes, FaCheck, FaFileAlt, FaCalculator, FaArrowDown } from 'react-icons/fa';

const Banking = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationVariant, setNotificationVariant] = useState("success");
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [dateRange, setDateRange] = useState("Today");
  const [syncingAccounts, setSyncingAccounts] = useState({
    operating: false,
    payroll: false,
    projectMaterials: false
  });

  // Sample transaction data
  const transactions = {
    operating: [
      { date: "2024-01-31", description: "Client Payment - Johnson Family", amount: "$15,000", type: "credit" },
      { date: "2024-01-30", description: "Material Purchase - Home Depot", amount: "$3,500", type: "debit" },
      { date: "2024-01-29", description: "Client Payment - Smith Residence", amount: "$8,000", type: "credit" },
      { date: "2024-01-28", description: "Equipment Rental", amount: "$1,200", type: "debit" },
    ],
    payroll: [
      { date: "2024-01-30", description: "Monthly Payroll", amount: "$25,000", type: "debit" },
      { date: "2024-01-15", description: "Bi-weekly Payroll", amount: "$12,500", type: "debit" },
      { date: "2024-01-01", description: "Bi-weekly Payroll", amount: "$12,500", type: "debit" },
    ],
    projectMaterials: [
      { date: "2024-01-29", description: "Lumber Purchase", amount: "$5,800", type: "debit" },
      { date: "2024-01-25", description: "Client Deposit - Brown Estate", amount: "$10,000", type: "credit" },
      { date: "2024-01-22", description: "Plumbing Supplies", amount: "$2,300", type: "debit" },
    ]
  };

  // Sample insights data
  const insights = [
    {
      id: "quality-risk",
      title: "Quality Risk",
      type: "HIGH",
      summary: "Weather conditions may impact concrete",
      details: "Detailed analysis of weather conditions shows a 75% chance of rain in the next 48 hours. This could significantly impact concrete curing time for the foundation work scheduled this week. Recommended actions: 1) Delay concrete pouring by 2 days, 2) Prepare waterproof covers for the site, 3) Reschedule related tasks.",
      action: "View Details"
    },
    {
      id: "deposits",
      title: "Deposits",
      type: "MEDIUM",
      summary: "$245k in client deposits expected",
      details: "Three clients have pending deposits totaling $245,000. Johnson Family ($85,000) - Kitchen renovation, Brown Estate ($120,000) - Exterior work, Smith Residence ($40,000) - Bathroom remodel. All deposits are overdue by 5-7 days. Recommended actions: 1) Send payment reminders, 2) Follow up with phone calls, 3) Offer payment plan options if needed.",
      action: "Process"
    }
  ];

  const handleDateRangeChange = (e) => {
    setDateRange(e.target.value);
    setNotificationMessage(`Date range changed to: ${e.target.value}`);
    setNotificationVariant("info");
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleSyncAllAccounts = () => {
    setNotificationMessage("All accounts are being synchronized...");
    setNotificationVariant("info");
    setShowNotification(true);
    
    // Set all accounts to syncing state
    setSyncingAccounts({
      operating: true,
      payroll: true,
      projectMaterials: true
    });
    
    // Simulate sync completion after 2 seconds
    setTimeout(() => {
      setSyncingAccounts({
        operating: false,
        payroll: false,
        projectMaterials: false
      });
      setNotificationMessage("All accounts synchronized successfully!");
      setNotificationVariant("success");
      setTimeout(() => setShowNotification(false), 3000);
    }, 2000);
  };

  const handleViewTransactions = (accountName) => {
    setSelectedAccount(accountName);
    setShowTransactionModal(true);
  };

  const handleSyncAccount = (accountName) => {
    setNotificationMessage(`Syncing ${accountName}...`);
    setNotificationVariant("info");
    setShowNotification(true);
    
    // Set specific account to syncing state
    setSyncingAccounts({
      ...syncingAccounts,
      [accountName]: true
    });
    
    // Simulate sync completion after 1.5 seconds
    setTimeout(() => {
      setSyncingAccounts({
        ...syncingAccounts,
        [accountName]: false
      });
      setNotificationMessage(`${accountName} synchronized successfully!`);
      setNotificationVariant("success");
      setTimeout(() => setShowNotification(false), 3000);
    }, 1500);
  };

  const handleInsightAction = (insightId) => {
    const insight = insights.find(i => i.id === insightId);
    if (insight) {
      setSelectedInsight(insight);
      setShowInsightModal(true);
    } else {
      setNotificationMessage(`Action: ${insightId}`);
      setNotificationVariant("info");
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }
  };

  const handleInsightActionComplete = () => {
    setNotificationMessage(`${selectedInsight.action} completed successfully`);
    setNotificationVariant("success");
    setShowNotification(true);
    setShowInsightModal(false);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <Container fluid className="px-3 px-md-4" style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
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

      {/* Header - Updated to match BookkeeperDashboard */}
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

      {/* Metrics Cards */}
      <Row className="g-3 g-lg-4 mb-4">
        {[
          { icon: <FaDollarSign size={24} color="#4CAF50" />, title: "Outstanding AR", value: "$72,250", bg: "#F5F5F5" },
          { icon: <FaExclamationTriangle size={24} color="#FF9800" />, title: "Overdue Invoices", value: "8", bg: "#F5F5F5" },
          { icon: <FaFileInvoiceDollar size={24} color="#2196F3" />, title: "Pending Bills", value: "15", bg: "#F5F5F5" },
          { icon: <FaMoneyBillWave size={24} color="#9C27B0" />, title: "Cash on Hand", value: "$158,750", bg: "#F5F5F5" },
          { icon: <FaChartLine size={24} color="#E91E63" />, title: "Monthly Revenue", value: "$420,000", bg: "#F5F5F5", trend: "up" },
          { icon: <FaWallet size={24} color="#607D8B" />, title: "Monthly Expenses", value: "$185,000", bg: "#F5F5F5", trend: "down" }
        ].map((item, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={2}>
            <Card className="h-100" style={{
              backgroundColor: item.bg,
              border: 'none',
              borderRadius: '8px',
            }}>
              <Card.Body className="d-flex flex-column justify-content-between">
                <div className="d-flex align-items-center">
                  {item.icon}
                </div>
                <div className="mt-3">
                  <div className="text-muted small fw-medium">{item.title}</div>
                  <div className="fw-bold" style={{ fontSize: '1.25rem' }}>{item.value}</div>
                  {item.trend && (
                    <div className={`small ${item.trend === 'up' ? 'text-success' : 'text-danger'} d-flex align-items-center`}>
                      {item.trend === 'up' ? '↑' : '↓'}
                    </div>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Bank Accounts & Reconciliation Section */}
      <Card className="mb-4" style={{
        borderRadius: '8px',
        border: '1px solid #ddd',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        <Card.Header className="bg-white border-bottom d-flex flex-column flex-sm-row justify-content-between align-items-center py-3">
          <h5 className="mb-3 mb-sm-0 fw-bold">Bank Accounts & Reconciliation</h5>
          <Button variant="warning" size="sm" className="d-flex align-items-center rounded-pill" onClick={handleSyncAllAccounts}>
            <FaSync className="me-2" /> Sync All Accounts
          </Button>
        </Card.Header>
        <Card.Body className="p-3 p-md-4">
          {/* Operating Account */}
          <div className="border rounded p-3 mb-3 bg-white">
            <div className="d-flex flex-column flex-sm-row justify-content-between mb-2">
              <div>
                <div className="fw-bold">Operating Account</div>
                <div className="text-muted small">TD Business Banking</div>
                <div className="text-muted small">Last sync: 2024-01-31 09:30 AM</div>
              </div>
              <div className="text-sm-end mt-2 mt-sm-0">
                <div className="fw-bold" style={{ fontSize: '1.25rem' }}>$15000</div>
                <Badge bg="success" className="mt-1">Reconciled</Badge>
              </div>
            </div>
            <hr className="my-2" />
            <div className="d-flex flex-wrap gap-2">
              <Button variant="outline-dark" size="sm" className="d-flex align-items-center rounded-pill" onClick={() => handleViewTransactions("operating")}>
                <FaEye className="me-1" /> View Transaction
              </Button>
              <Button variant="outline-dark" size="sm" className="d-flex align-items-center rounded-pill" onClick={() => handleSyncAccount("operating")}>
                <FaSync className={`me-1 ${syncingAccounts.operating ? "spin-animation" : ""}`} /> Sync
              </Button>
            </div>
          </div>

          {/* Payroll Account */}
          <div className="border rounded p-3 mb-3 bg-white">
            <div className="d-flex flex-column flex-sm-row justify-content-between mb-2">
              <div>
                <div className="fw-bold">Payroll Account</div>
                <div className="text-muted small">TD Business Banking</div>
                <div className="text-muted small">Last sync: 2024-01-31 09:30 AM</div>
              </div>
              <div className="text-sm-end mt-2 mt-sm-0">
                <div className="fw-bold" style={{ fontSize: '1.25rem' }}>$45,000</div>
                <Badge bg="warning" className="mt-1">Needs Reconciliation</Badge>
              </div>
            </div>
            <hr className="my-2" />
            <div className="d-flex flex-wrap gap-2">
              <Button variant="outline-dark" size="sm" className="d-flex align-items-center rounded-pill" onClick={() => handleViewTransactions("payroll")}>
                <FaEye className="me-1" /> View Transaction
              </Button>
              <Button variant="outline-dark" size="sm" className="d-flex align-items-center rounded-pill" onClick={() => handleSyncAccount("payroll")}>
                <FaSync className={`me-1 ${syncingAccounts.payroll ? "spin-animation" : ""}`} /> Sync
              </Button>
            </div>
          </div>

          {/* Project Materials Account */}
          <div className="border rounded p-3 bg-white">
            <div className="d-flex flex-column flex-sm-row justify-content-between mb-2">
              <div>
                <div className="fw-bold">Project Materials</div>
                <div className="text-muted small">RBC Business</div>
                <div className="text-muted small">Last sync: 2024-01-30 05:00 PM</div>
              </div>
              <div className="text-sm-end mt-2 mt-sm-0">
                <div className="fw-bold" style={{ fontSize: '1.25rem' }}>$15000</div>
                <Badge bg="success" className="mt-1">Reconciled</Badge>
              </div>
            </div>
            <hr className="my-2" />
            <div className="d-flex flex-wrap gap-2">
              <Button variant="outline-dark" size="sm" className="d-flex align-items-center rounded-pill" onClick={() => handleViewTransactions("projectMaterials")}>
                <FaEye className="me-1" /> View Transaction
              </Button>
              <Button variant="outline-dark" size="sm" className="d-flex align-items-center rounded-pill" onClick={() => handleSyncAccount("projectMaterials")}>
                <FaSync className={`me-1 ${syncingAccounts.projectMaterials ? "spin-animation" : ""}`} /> Sync
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* AI Insights & Recommendations */}
      <Card style={{
        borderRadius: '8px',
        border: '1px solid #ddd',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        <Card.Header className="bg-white border-bottom d-flex flex-column flex-sm-row justify-content-between align-items-center py-3">
          <h5 className="mb-3 mb-sm-0 fw-bold d-flex align-items-center">
            <FaInfoCircle className="me-2 text-primary" /> AI Insights & Recommendations
          </h5>
          <Button variant="link" className="p-0 text-primary text-decoration-none" onClick={() => handleInsightAction("View All Insights")}>View All</Button>
        </Card.Header>
        <Card.Body className="p-3 p-md-4">
          <div className="d-flex flex-column flex-md-row gap-3">
            {/* Quality Risk Alert */}
            <Alert variant="danger" className="d-flex align-items-center p-3 rounded">
              <div className="d-flex flex-column flex-sm-row align-items-center gap-2">
                <div className="d-flex align-items-center gap-1">
                  <FaExclamationTriangle size={16} color="#fff" />
                  <span className="small fw-bold">Quality Risk</span>
                  <span className="badge bg-danger">HIGH</span>
                </div>
                <div className="small">
                  Weather conditions may impact concrete
                  <Button variant="link" className="p-0 small text-primary text-decoration-none ms-2" onClick={() => handleInsightAction("quality-risk")}>View Details</Button>
                </div>
              </div>
            </Alert>

            {/* Deposits Alert */}
            <Alert variant="success" className="d-flex align-items-center p-3 rounded">
              <div className="d-flex flex-column flex-sm-row align-items-center gap-2">
                <div className="d-flex align-items-center gap-1">
                  <FaDollarSign size={16} color="#fff" />
                  <span className="small fw-bold">Deposits</span>
                  <span className="badge bg-success">MEDIUM</span>
                </div>
                <div className="small">
                  $245k in client deposits expected
                  <Button variant="link" className="p-0 small text-primary text-decoration-none ms-2" onClick={() => handleInsightAction("deposits")}>Process</Button>
                </div>
              </div>
            </Alert>
          </div>
        </Card.Body>
      </Card>

      {/* Transaction Modal */}
      <Modal show={showTransactionModal} onHide={() => setShowTransactionModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Transactions - {selectedAccount === "operating" ? "Operating Account" : selectedAccount === "payroll" ? "Payroll Account" : "Project Materials Account"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedAccount && (
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                {transactions[selectedAccount].map((transaction, index) => (
                  <tr key={index}>
                    <td>{transaction.date}</td>
                    <td>{transaction.description}</td>
                    <td className={transaction.type === "credit" ? "text-success" : "text-danger"}>
                      {transaction.type === "credit" ? "+" : "-"}{transaction.amount}
                    </td>
                    <td>
                      <Badge bg={transaction.type === "credit" ? "success" : "danger"}>
                        {transaction.type === "credit" ? "Credit" : "Debit"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowTransactionModal(false)}>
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
                <strong>Type:</strong> <Badge bg={selectedInsight.type === "HIGH" ? "danger" : "success"}>{selectedInsight.type}</Badge>
              </div>
              <div className="mb-3">
                <strong>Summary:</strong> {selectedInsight.summary}
              </div>
              <hr />
              <div>
                <strong>Details:</strong>
                <p className="mt-2">{selectedInsight.details}</p>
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

      <style jsx>{`
        .spin-animation {
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Container>
  );
};

export default Banking;