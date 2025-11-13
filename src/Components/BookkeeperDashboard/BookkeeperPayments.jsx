import React, { useState } from "react";
import { FiDownload, FiPlus, FiFileText, FiMoreHorizontal, FiX, FiEdit, FiTrash2, FiShare } from "react-icons/fi";
import { FaCalculator, FaArrowDown } from "react-icons/fa";
import { Modal, Button, Form, Card, Alert, Badge } from "react-bootstrap";

const payments = [
  {
    id: 1,
    type: "Invoice Payment",
    client: "Johnson Family",
    date: "30/01/2024",
    amount: "$15,000",
    method: "Bank Transfer",
    ref: "TXN-789654",
    details: "Payment for kitchen renovation and bathroom fixtures. Project completed on 25/01/2024.",
    status: "Completed"
  },
  {
    id: 2,
    type: "BILL Payment",
    client: "Elite Cabinetry",
    date: "29/01/2024",
    amount: "$28,500",
    method: "ACH",
    ref: "ACH-455789",
    details: "Payment for custom kitchen cabinets installation in Brown Estate project.",
    status: "Completed"
  },
  {
    id: 3,
    type: "Invoice Payment",
    client: "Brown Estate",
    date: "28/01/2024",
    amount: "$8,500",
    method: "Check",
    ref: "CHK-1234",
    details: "Partial payment for exterior landscaping and driveway construction.",
    status: "Pending"
  },
];

const insights = [
  {
    type: "high",
    title: "Quality Risk",
    detail: "Weather conditions may impact concrete",
    action: "View Details",
    content: "Detailed analysis of weather conditions shows a 75% chance of rain in the next 48 hours. This could significantly impact concrete curing time for the foundation work scheduled this week. Recommended actions: 1) Delay concrete pouring by 2 days, 2) Prepare waterproof covers for the site, 3) Reschedule related tasks."
  },
  {
    type: "medium",
    title: "Deposits",
    detail: "$245k in client deposits expected",
    action: "Process",
    content: "Three clients have pending deposits totaling $245,000. Johnson Family ($85,000) - Kitchen renovation, Brown Estate ($120,000) - Exterior work, Smith Residence ($40,000) - Bathroom remodel. All deposits are overdue by 5-7 days. Recommended actions: 1) Send payment reminders, 2) Follow up with phone calls, 3) Offer payment plan options if needed."
  },
  {
    type: "new",
    title: "Documents",
    detail: "3 permit applications require review",
    action: "Review",
    content: "Three permit applications are pending review: 1) Building permit for downtown office renovation (submitted 3 days ago), 2) Electrical permit for residential complex (submitted 5 days ago), 3) Plumbing permit for commercial kitchen (submitted 2 days ago). All applications require your approval before submission to the city. Recommended actions: 1) Review and approve/deny applications, 2) Prepare any additional documentation required, 3) Schedule inspections if approved."
  }
];

export default function BookKeeperPayments() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [showMoreOptionsModal, setShowMoreOptionsModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [dateRange, setDateRange] = useState("Today"); // Added for date range selector

  const handleViewPayment = (payment) => {
    setSelectedPayment(payment);
    setShowPaymentModal(true);
  };

  const handleViewDetails = (payment) => {
    setSelectedPayment(payment);
    setShowPaymentModal(true);
  };

  const handleMoreOptions = (payment) => {
    setSelectedPayment(payment);
    setShowMoreOptionsModal(true);
  };

  const handleEditPayment = () => {
    setNotificationMessage(`Editing payment ${selectedPayment.ref}`);
    setShowNotification(true);
    setShowMoreOptionsModal(false);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleDeletePayment = () => {
    setNotificationMessage(`Payment ${selectedPayment.ref} deleted`);
    setShowNotification(true);
    setShowMoreOptionsModal(false);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleSharePayment = () => {
    setNotificationMessage(`Payment ${selectedPayment.ref} shared`);
    setShowNotification(true);
    setShowMoreOptionsModal(false);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleExport = () => {
    setNotificationMessage("Payment data exported successfully");
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleCreateInvoice = () => {
    setShowInvoiceModal(true);
  };

  const handleInsightAction = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  // Added handler for date range change
  const handleDateRangeChange = (e) => {
    setDateRange(e.target.value);
    setNotificationMessage(`Date range changed to: ${e.target.value}`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="container-fluid bg-light min-vh-100 p-4">
      {/* Notification */}
      {showNotification && (
        <Alert variant="success" className="position-fixed top-0 end-0 m-3" style={{ zIndex: 1000 }}>
          {notificationMessage}
        </Alert>
      )}

      {/* Header - Updated to match previous components */}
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

      {/* Summary Cards */}
      <div className="row g-3 mb-5">
        <SummaryCard title="Outstanding AR" value="$72,250" icon="💲" />
        <SummaryCard title="Overdue Invoices" value="8" icon="⚠" />
        <SummaryCard title="Pending Bills" value="15" icon="📄" />
        <SummaryCard title="Cash on Hand" value="$158,750" icon="💰" />
        <SummaryCard title="Monthly Revenue" value="$420,000" icon="📈" trend="up" />
        <SummaryCard title="Monthly Expenses" value="$185,000" icon="📉" trend="down" />
      </div>

      {/* Payment Tracking */}
      <Card className="mb-5 shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Payment Tracking</h2>
            <div>
              <Button variant="outline-secondary" className="me-2" onClick={handleExport}>
                <FiDownload className="me-2" />
                Export
              </Button>
              <Button variant="warning" onClick={handleCreateInvoice}>
                <FiPlus className="me-2" />
                Create Invoice
              </Button>
            </div>
          </div>

          {payments.map((p, i) => (
            <div key={i} className="border-top py-3">
              <div className="row">
                <div className="col-md-7">
                  <p className="fw-semibold mb-1">{p.type}</p>
                  <p className="mb-1">{p.client}</p>
                  <p className="text-muted small mb-1">{p.date}</p>
                  <p className="fst-italic text-muted small mb-0">Ref: {p.ref}</p>
                </div>
                <div className="col-md-5 text-md-end">
                  <p className="fw-semibold mb-1">{p.amount}</p>
                  <p className="text-muted small mb-2">{p.method}</p>
                  <div className="d-flex justify-content-md-end gap-3 text-muted">
                    <FiFileText title="Details" className="cursor-pointer" onClick={() => handleViewDetails(p)} />
                    <FiMoreHorizontal title="More" className="cursor-pointer" onClick={() => handleMoreOptions(p)} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Card.Body>
      </Card>

      {/* Insights & Recommendations */}
      <Card className="shadow-sm">
        <Card.Body>
          <h3 className="mb-4">AI Insights & Recommendations</h3>
          <div className="row g-3">
            {insights.map((insight, i) => (
              <InsightCard
                key={i}
                type={insight.type}
                title={insight.title}
                detail={insight.detail}
                action={insight.action}
                onActionClick={() => handleInsightAction(insight)}
              />
            ))}
          </div>
        </Card.Body>
      </Card>

      {/* Payment Details Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Payment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPayment && (
            <>
              <div className="mb-3">
                <strong>Payment Type:</strong> {selectedPayment.type}
              </div>
              <div className="mb-3">
                <strong>Client:</strong> {selectedPayment.client}
              </div>
              <div className="mb-3">
                <strong>Date:</strong> {selectedPayment.date}
              </div>
              <div className="mb-3">
                <strong>Amount:</strong> {selectedPayment.amount}
              </div>
              <div className="mb-3">
                <strong>Method:</strong> {selectedPayment.method}
              </div>
              <div className="mb-3">
                <strong>Reference:</strong> {selectedPayment.ref}
              </div>
              <div className="mb-3">
                <strong>Status:</strong> {selectedPayment.status}
              </div>
              <div className="mb-3">
                <strong>Details:</strong> {selectedPayment.details}
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* More Options Modal */}
      <Modal show={showMoreOptionsModal} onHide={() => setShowMoreOptionsModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Payment Options</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPayment && (
            <>
              <div className="mb-3">
                <strong>Payment:</strong> {selectedPayment.ref} - {selectedPayment.client}
              </div>
              <div className="d-grid gap-2">
                <Button variant="outline-primary" className="text-start" onClick={handleEditPayment}>
                  <FiEdit className="me-2" />
                  Edit Payment
                </Button>
                <Button variant="outline-primary" className="text-start" onClick={handleSharePayment}>
                  <FiShare className="me-2" />
                  Share Payment
                </Button>
                <Button variant="outline-danger" className="text-start" onClick={handleDeletePayment}>
                  <FiTrash2 className="me-2" />
                  Delete Payment
                </Button>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowMoreOptionsModal(false)}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Insight Details Modal */}
      <Modal show={showInsightModal} onHide={() => setShowInsightModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInsight && (
            <>
              <div className="mb-3">
                <strong>Type:</strong> {selectedInsight.type}
              </div>
              <div className="mb-3">
                <strong>Summary:</strong> {selectedInsight.detail}
              </div>
              <div className="mb-3">
                <strong>Details:</strong> {selectedInsight.content}
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button 
            variant="warning" 
            onClick={() => {
              setNotificationMessage(`${selectedInsight.action} completed successfully`);
              setShowNotification(true);
              setShowInsightModal(false);
              setTimeout(() => setShowNotification(false), 3000);
            }}
          >
            {selectedInsight?.action}
          </Button>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Create Invoice Modal */}
      <Modal show={showInvoiceModal} onHide={() => setShowInvoiceModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Invoice</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Client Name</Form.Label>
              <Form.Control type="text" placeholder="Enter client name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Project</Form.Label>
              <Form.Control type="text" placeholder="Enter project name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="text" placeholder="Enter amount" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control type="date" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Enter invoice description" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInvoiceModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="warning" 
            onClick={() => {
              setNotificationMessage("Invoice created successfully");
              setShowNotification(true);
              setShowInvoiceModal(false);
              setTimeout(() => setShowNotification(false), 3000);
            }}
          >
            Create Invoice
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

function SummaryCard({ title, value, icon, trend }) {
  const trendSymbol = trend === "up" ? "↑" : trend === "down" ? "↓" : "";
  const trendColor = trend === "up" ? "text-success" : trend === "down" ? "text-danger" : "";

  return (
    <div className="col-md-6 col-lg-4 col-xl-2">
      <Card className="h-100 shadow-sm">
        <Card.Body className="d-flex flex-column align-items-start">
          <div className="fs-4 mb-2">{icon}</div>
          <p className="text-muted small mb-1">{title}</p>
          <p className="fs-5 fw-semibold mb-0">
            {value} {trend && <span className={trendColor + " fw-bold"}>{trendSymbol}</span>}
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}

function InsightCard({ type, title, detail, action, onActionClick }) {
  const borderVariant = type === "high" ? "danger" : type === "medium" ? "success" : "primary";
  const textVariant = type === "high" ? "danger" : type === "medium" ? "success" : "primary";

  return (
    <div className="col-md-6 col-lg-4">
      <Card border={borderVariant} className={`h-100 text-${textVariant}`}>
        <Card.Body>
          <p className="fw-bold mb-2">{title}</p>
          <p className="mb-3">{detail}</p>
          <Button variant="link" className={`text-${textVariant} p-0 text-decoration-none fw-semibold`} onClick={onActionClick}>
            {action}
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}