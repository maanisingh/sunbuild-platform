import React, { useState } from "react";
import {
  Card,
  Button,
  Table,
  InputGroup,
  FormControl,
  Badge,
  Modal,
  Form,
  Row,
  Col,
  Alert,
} from "react-bootstrap";
import { FaSearch, FaPlus, FaEye, FaPaperPlane, FaCalculator, FaArrowDown } from "react-icons/fa";

const BookkeeperInvoice = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("Today"); // Added for date range selector
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      client: "Johnson Family",
      project: "Waterfront Dream Home",
      invoice: "INV-2024-089",
      amount: "$25,000",
      dueDate: "01/02/2024",
      status: "Overdue (3d)",
      statusType: "danger",
      details: "Payment for construction materials and labor for the first phase of the project.",
      email: "johnson@example.com",
    },
    {
      id: 2,
      client: "Smith Residence",
      project: "Modern Farmhouse",
      invoice: "INV-2024-090",
      amount: "$18,500",
      dueDate: "01/15/2024",
      status: "Due Soon",
      statusType: "warning",
      details: "Payment for completed kitchen and bathroom renovations.",
      email: "smith@example.com",
    },
    {
      id: 3,
      client: "Williams Estate",
      project: "Luxury Manor",
      invoice: "INV-2024-091",
      amount: "$25,000",
      dueDate: "01/02/2024",
      status: "Overdue (3d)",
      statusType: "danger",
      details: "Payment for exterior landscaping and driveway construction.",
      email: "williams@example.com",
    },
    {
      id: 4,
      client: "Davis Custom",
      project: "Contemporary Villa",
      invoice: "INV-2024-092",
      amount: "$22,750",
      dueDate: "01/20/2024",
      status: "Current",
      statusType: "success",
      details: "Payment for initial design consultation and architectural plans.",
      email: "davis@example.com",
    },
  ]);

  const [newInvoice, setNewInvoice] = useState({
    client: "",
    project: "",
    amount: "",
    dueDate: "",
    details: "",
    email: "",
  });

  const [notification, setNotification] = useState({
    show: false,
    message: "",
    variant: "success",
  });

  const stats = [
    { title: "Outstanding AR", value: "$72,250", icon: "💵" },
    { title: "Overdue Invoices", value: "8", icon: "⚠" },
    { title: "Pending Bills", value: "15", icon: "🧾" },
    { title: "Cash on Hand", value: "$158,750", icon: "💰" },
    { title: "Monthly Revenue", value: "$420,000", icon: "📈" },
    { title: "Monthly Expenses", value: "$185,000", icon: "📉" },
  ];

  // Added handler for date range change
  const handleDateRangeChange = (e) => {
    setDateRange(e.target.value);
    setNotification({
      show: true,
      message: `Date range changed to: ${e.target.value}`,
      variant: "info",
    });
    setTimeout(() => {
      setNotification({ show: false, message: "", variant: "success" });
    }, 3000);
  };

  // Filter invoices based on search term
  const filteredInvoices = invoices.filter(
    (inv) =>
      inv.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.invoice.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setShowViewModal(true);
  };

  const handleSendReminder = (invoice) => {
    setNotification({
      show: true,
      message: `Reminder sent to ${invoice.client} at ${invoice.email}`,
      variant: "info",
    });
    setTimeout(() => {
      setNotification({ show: false, message: "", variant: "success" });
    }, 3000);
  };

  const handleCreateInvoice = () => {
    // Generate a new invoice number
    const newInvoiceNumber = `INV-2024-${String(invoices.length + 90).padStart(3, "0")}`;
    
    // Create new invoice object
    const invoice = {
      id: invoices.length + 1,
      client: newInvoice.client,
      project: newInvoice.project,
      invoice: newInvoiceNumber,
      amount: `$${newInvoice.amount}`,
      dueDate: newInvoice.dueDate,
      status: "Current",
      statusType: "success",
      details: newInvoice.details,
      email: newInvoice.email,
    };

    // Add to invoices array
    setInvoices([...invoices, invoice]);
    
    // Reset form and close modal
    setNewInvoice({
      client: "",
      project: "",
      amount: "",
      dueDate: "",
      details: "",
      email: "",
    });
    setShowCreateModal(false);
    
    // Show notification
    setNotification({
      show: true,
      message: `Invoice ${newInvoiceNumber} created successfully`,
      variant: "success",
    });
    setTimeout(() => {
      setNotification({ show: false, message: "", variant: "success" });
    }, 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewInvoice({ ...newInvoice, [name]: value });
  };

  return (
    <div
      className="container-fluid py-4 px-3"
      style={{ backgroundColor: "#f7f8fc", minHeight: "100vh" }}
    >
      {/* Notification */}
      {notification.show && (
        <Alert
          variant={notification.variant}
          className="position-fixed"
          style={{
            top: "20px",
            right: "20px",
            zIndex: "9999",
            minWidth: "300px",
          }}
          onClose={() => setNotification({ show: false })}
          dismissible
        >
          {notification.message}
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

      {/* Top Stats */}
      <div className="row g-3 mb-4">
        {stats.map((item, i) => (
          <div className="col-6 col-md-4 col-lg-2" key={i}>
            <Card className="shadow-sm border-0 text-center h-100">
              <Card.Body>
                <div style={{ fontSize: "1.8rem" }}>{item.icon}</div>
                <div className="fw-semibold mt-2">{item.title}</div>
                <div className="fw-bold fs-5 mt-1">{item.value}</div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      {/* Accounts Receivable Management */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <div className="d-flex justify-content-end align-items-center" style={{ gap: "10px", flexWrap: "nowrap" }}>
            <InputGroup style={{ width: "250px" }}>
              <FormControl
                placeholder="Search Invoices..."
                aria-label="Search Invoices"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button variant="outline-secondary" id="button-search">
                <FaSearch />
              </Button>
            </InputGroup>

            <Button
              variant="warning"
              className="fw-semibold text-dark d-flex align-items-center"
              style={{ whiteSpace: "nowrap" }}
              onClick={() => setShowCreateModal(true)}
            >
              <FaPlus className="me-2" /> Create Invoice
            </Button>
          </div>

          <div className="table-responsive">
            <Table hover>
              <thead className="table-light">
                <tr>
                  <th>Client</th>
                  <th>Project</th>
                  <th>Invoices</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((inv, idx) => (
                  <tr key={idx}>
                    <td>{inv.client}</td>
                    <td>{inv.project}</td>
                    <td>{inv.invoice}</td>
                    <td>{inv.amount}</td>
                    <td>{inv.dueDate}</td>
                    <td>
                      <Badge bg={inv.statusType}>{inv.status}</Badge>
                    </td>
                    <td>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="me-2"
                        onClick={() => handleViewInvoice(inv)}
                      >
                        <FaEye />
                      </Button>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleSendReminder(inv)}
                      >
                        <FaPaperPlane />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      {/* AI Insights */}
      <Card className="shadow-sm border-0">
        <Card.Body>
          <h6 className="fw-bold mb-3">AI Insights & Recommendations</h6>

          <div className="d-flex flex-wrap gap-3">
            {/* CARD 1 */}
            <Card
              className="border-danger flex-fill d-flex align-items-center justify-content-between px-3"
              style={{
                minWidth: "250px",
                height: "50px",
                backgroundColor: "#fff5f5",
              }}
            >
              <div className="d-flex align-items-center gap-2 h-100">
                <Badge bg="danger" className="d-flex align-items-center">
                  HIGH
                </Badge>
                <span className="fw-bold text-danger d-flex align-items-center">
                  Quality Risk
                </span>
              </div>
            </Card>

            {/* CARD 2 */}
            <Card
              className="border-success flex-fill d-flex align-items-center justify-content-between px-3"
              style={{
                minWidth: "250px",
                height: "50px",
                backgroundColor: "#f2fff2",
              }}
            >
              <div className="d-flex align-items-center gap-2 h-100">
                <Badge bg="success" className="d-flex align-items-center">
                  MEDIUM
                </Badge>
                <span className="fw-bold text-success d-flex align-items-center">
                  Deposits
                </span>
              </div>
            </Card>

            {/* CARD 3 */}
            <Card
              className="border-primary flex-fill d-flex align-items-center justify-content-between px-3"
              style={{
                minWidth: "250px",
                height: "50px",
                backgroundColor: "#f0f7ff",
              }}
            >
              <div className="d-flex align-items-center gap-2 h-100">
                <Badge bg="primary" className="d-flex align-items-center">
                  NEW
                </Badge>
                <span className="fw-bold text-primary d-flex align-items-center">
                  Documents
                </span>
              </div>
            </Card>
          </div>
        </Card.Body>
      </Card>

      {/* Create Invoice Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Invoice</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="clientName">
                  <Form.Label>Client Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter client name"
                    name="client"
                    value={newInvoice.client}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="projectName">
                  <Form.Label>Project Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter project name"
                    name="project"
                    value={newInvoice.project}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="amount">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter amount"
                    name="amount"
                    value={newInvoice.amount}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="dueDate">
                  <Form.Label>Due Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="dueDate"
                    value={newInvoice.dueDate}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={12}>
                <Form.Group controlId="email">
                  <Form.Label>Client Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter client email"
                    name="email"
                    value={newInvoice.email}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3" controlId="details">
              <Form.Label>Details</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Enter invoice details"
                name="details"
                value={newInvoice.details}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateInvoice}>
            Create Invoice
          </Button>
        </Modal.Footer>
      </Modal>

      {/* View Invoice Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Invoice Details: {selectedInvoice?.invoice}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInvoice && (
            <>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Client:</strong> {selectedInvoice.client}</p>
                  <p><strong>Project:</strong> {selectedInvoice.project}</p>
                  <p><strong>Amount:</strong> {selectedInvoice.amount}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Invoice Number:</strong> {selectedInvoice.invoice}</p>
                  <p><strong>Due Date:</strong> {selectedInvoice.dueDate}</p>
                  <p><strong>Status:</strong> <Badge bg={selectedInvoice.statusType}>{selectedInvoice.status}</Badge></p>
                </Col>
              </Row>
              <hr />
              <h6>Details</h6>
              <p>{selectedInvoice.details}</p>
              <hr />
              <p><strong>Client Email:</strong> {selectedInvoice.email}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default BookkeeperInvoice;