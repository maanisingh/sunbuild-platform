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

const Invoice = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("Today"); // Added for date range selector
  const [bills, setBills] = useState([
    {
      id: 1,
      vendor: "Johnson Supplies",
      bill: "Building Materials",
      project: "PROJ-2024-089",
      amount: "$25,000",
      dueDate: "01/02/2024",
      status: "Pending Approval",
      statusType: "warning",
      details: "Building materials for the foundation and structure of new residential project.",
      email: "billing@johnsonsupplies.com",
    },
    {
      id: 2,
      vendor: "Smith Traders",
      bill: "Wood Panels",
      project: "PROJ-2024-090",
      amount: "$18,500",
      dueDate: "05/02/2024",
      status: "Due Soon",
      statusType: "danger",
      details: "Premium wood panels for custom cabinetry and interior design elements.",
      email: "accounts@smithtraders.com",
    },
    {
      id: 3,
      vendor: "Williams Hardware",
      bill: "Plumbing Fixtures",
      project: "PROJ-2024-091",
      amount: "$25,000",
      dueDate: "10/02/2024",
      status: "Approval",
      statusType: "success",
      details: "High-end plumbing fixtures for bathrooms and kitchen areas.",
      email: "billing@williamshardware.com",
    },
    {
      id: 4,
      vendor: "Davis Electricals",
      bill: "Wiring & Lights",
      project: "PROJ-2024-092",
      amount: "$22,750",
      dueDate: "15/02/2024",
      status: "overDue",
      statusType: "danger",
      details: "Complete electrical wiring system and lighting fixtures for the entire property.",
      email: "accounts@daviselectricals.com",
    },
  ]);

  const [newBill, setNewBill] = useState({
    vendor: "",
    bill: "",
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
    { title: "Overdue Bills", value: "8", icon: "⚠" },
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

  // Filter bills based on search term
  const filteredBills = bills.filter(
    (bill) =>
      bill.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.bill.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.project.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewBill = (bill) => {
    setSelectedBill(bill);
    setShowViewModal(true);
  };

  const handleSendReminder = (bill) => {
    setNotification({
      show: true,
      message: `Reminder sent to ${bill.vendor} at ${bill.email}`,
      variant: "info",
    });
    setTimeout(() => {
      setNotification({ show: false, message: "", variant: "success" });
    }, 3000);
  };

  const handleCreateBill = () => {
    // Create new bill object
    const bill = {
      id: bills.length + 1,
      vendor: newBill.vendor,
      bill: newBill.bill,
      project: newBill.project,
      amount: `$${newBill.amount}`,
      dueDate: newBill.dueDate,
      status: "Pending Approval",
      statusType: "warning",
      details: newBill.details,
      email: newBill.email,
    };

    // Add to bills array
    setBills([...bills, bill]);
    
    // Reset form and close modal
    setNewBill({
      vendor: "",
      bill: "",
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
      message: `Bill for ${bill.vendor} created successfully`,
      variant: "success",
    });
    setTimeout(() => {
      setNotification({ show: false, message: "", variant: "success" });
    }, 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBill({ ...newBill, [name]: value });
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

      {/* Accounts Payable Management */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <div
            className="d-flex justify-content-end align-items-center"
            style={{ gap: "10px", flexWrap: "nowrap" }}
          >
            <InputGroup style={{ width: "250px" }}>
              <FormControl
                placeholder="Search Bills..."
                aria-label="Search Bills"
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
              <FaPlus className="me-2" /> Create Bill
            </Button>
          </div>

          <div className="table-responsive mt-3">
            <Table hover>
              <thead className="table-light">
                <tr>
                  <th>Vendor</th>
                  <th>Bill</th>
                  <th>Project</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBills.map((bill, idx) => (
                  <tr key={idx}>
                    <td>{bill.vendor}</td>
                    <td>{bill.bill}</td>
                    <td>{bill.project}</td>
                    <td>{bill.amount}</td>
                    <td>{bill.dueDate}</td>
                    <td>
                      <Badge bg={bill.statusType}>{bill.status}</Badge>
                    </td>
                    <td>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="me-2"
                        onClick={() => handleViewBill(bill)}
                      >
                        <FaEye />
                      </Button>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleSendReminder(bill)}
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

      {/* Default Bill Section */}
     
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

      {/* Create Bill Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Bill</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="vendorName">
                  <Form.Label>Vendor Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter vendor name"
                    name="vendor"
                    value={newBill.vendor}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="billName">
                  <Form.Label>Bill Description</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter bill description"
                    name="bill"
                    value={newBill.bill}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="project">
                  <Form.Label>Project</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter project ID"
                    name="project"
                    value={newBill.project}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="amount">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter amount"
                    name="amount"
                    value={newBill.amount}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="dueDate">
                  <Form.Label>Due Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="dueDate"
                    value={newBill.dueDate}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="email">
                  <Form.Label>Vendor Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter vendor email"
                    name="email"
                    value={newBill.email}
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
                placeholder="Enter bill details"
                name="details"
                value={newBill.details}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateBill}>
            Create Bill
          </Button>
        </Modal.Footer>
      </Modal>

      {/* View Bill Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Bill Details: {selectedBill?.bill}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedBill && (
            <>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Vendor:</strong> {selectedBill.vendor}</p>
                  <p><strong>Bill:</strong> {selectedBill.bill}</p>
                  <p><strong>Amount:</strong> {selectedBill.amount}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Project:</strong> {selectedBill.project}</p>
                  <p><strong>Due Date:</strong> {selectedBill.dueDate}</p>
                  <p><strong>Status:</strong> <Badge bg={selectedBill.statusType}>{selectedBill.status}</Badge></p>
                </Col>
              </Row>
              <hr />
              <h6>Details</h6>
              <p>{selectedBill.details}</p>
              <hr />
              <p><strong>Vendor Email:</strong> {selectedBill.email}</p>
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

export default Invoice;