import React, { useState } from 'react';
import { Home } from "lucide-react";
import { Modal, Button, Form } from "react-bootstrap";
import './ClientPayments.css';

const ClientPayments = () => {
  const invoices = [
    {
      id: 1,
      title: "Phase 1 - Foundation & Framing",
      description: "Foundation complete, framing 80% complete",
      phase: "Foundation & framing",
      dueDate: "1/25/2024",
      amount: "$25,000",
      status: "due"
    },
    {
      id: 2,
      title: "Phase 1 - Foundation & Framing",
      description: "Foundation complete, framing 80% complete",
      phase: "Foundation & framing",
      dueDate: "1/25/2024",
      amount: "$25,000",
      status: "due"
    },
    {
      id: 3,
      title: "Phase 1 - Foundation & Framing",
      description: "Foundation complete, framing 80% complete",
      phase: "Foundation & framing",
      dueDate: "1/25/2024",
      amount: "$25,000",
      status: "due"
    }
  ];

  const changeOrders = [
    {
      id: 1,
      title: "Additional Electrical Outlet in Master Bedroom",
      description: "Add outlet for bedside lighting and charging station",
      phase: "Foundation & framing",
      dueDate: "1/25/2024",
      amount: "$25,000",
      status: "pending"
    },
    {
      id: 2,
      title: "Additional Electrical Outlet in Master Bedroom",
      description: "Add outlet for bedside lighting and charging station",
      phase: "Foundation & framing",
      dueDate: "1/25/2024",
      amount: "$25,000",
      status: "pending"
    }
  ];

  // State for modals
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showChangeOrderModal, setShowChangeOrderModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: ''
  });

  // Event handlers
  const handlePayNow = (invoice) => {
    setSelectedInvoice(invoice);
    setShowInvoiceModal(true);
  };

  const handleViewInvoiceDetails = (invoice) => {
    setSelectedInvoice(invoice);
    setShowInvoiceModal(true);
  };

  const handleDownloadInvoice = (invoice) => {
    alert(`Downloading invoice: ${invoice.title}`);
  };

  const handleApproveOrder = (order) => {
    setSelectedOrder(order);
    setShowChangeOrderModal(true);
  };

  const handleRejectOrder = (order) => {
    if (window.confirm(`Are you sure you want to reject "${order.title}"?`)) {
      alert(`Change order "${order.title}" has been rejected.`);
    }
  };

  const handleDownloadOrder = (order) => {
    alert(`Downloading change order: ${order.title}`);
  };

  const handlePaymentSubmit = () => {
    if (paymentForm.cardNumber && paymentForm.expiryDate && paymentForm.cvv && paymentForm.name) {
      alert(`Payment of ${selectedInvoice?.amount} for "${selectedInvoice?.title}" processed successfully!`);
      setShowInvoiceModal(false);
      setPaymentForm({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        name: ''
      });
    } else {
      alert("Please fill all payment fields");
    }
  };

  const handleApproveChangeOrder = () => {
    alert(`Change order "${selectedOrder?.title}" has been approved!`);
    setShowChangeOrderModal(false);
  };

  return (
    <div className="ipui-wrapper">
      {/* Header */}
      <div className="cdash-header-section">
        <div className="cdash-container">
          <div className="cdash-brand-logo ms-4">
            <Home
              size={23}
              style={{
                backgroundColor: "#2cc9d7",
                color: "white",
                padding: "5px",
                borderRadius: "7px",
              }}
            />
            <span>Client Home owner</span>
          </div>
        </div>
      </div>
      
      <div className="ipui-container">
        {/* Invoices Section */}
        <div className="ipui-section-header">
          <h2 className="ipui-section-title">Invoices & Payments</h2>
        </div>

        {invoices.map((invoice) => (
          <div key={invoice.id} className="ipui-card">
            <div className="ipui-card-content border rounded-3">
              <div className="ipui-left-section">
                <div className="ipui-header-row">
                  <h3 className="ipui-title">{invoice.title}</h3>
                  <div className="ipui-amount-mobile">{invoice.amount}</div>
                </div>
                <p className="ipui-description">{invoice.description}</p>
                <div className="ipui-meta">
                  <span className="ipui-meta-item">Phase: {invoice.phase}</span>
                  <span className="ipui-meta-item">Due: {invoice.dueDate}</span>
                </div>
              </div>
              <div className="ipui-right-section">
                <div className="ipui-amount-desktop">{invoice.amount}</div>
                <span className="ipui-badge ipui-badge-danger">Due now</span>
                <div className="ipui-actions">
                  <button 
                    className="ipui-btn ipui-btn-warning"
                    onClick={() => handlePayNow(invoice)}
                  >
                    💳 Pay now
                  </button>
                  <button 
                    className="ipui-btn ipui-btn-outline"
                    onClick={() => handleDownloadInvoice(invoice)}
                  >
                    ⬇ Download
                  </button>
                  <button 
                    className="ipui-btn ipui-btn-outline"
                    onClick={() => handleViewInvoiceDetails(invoice)}
                  >
                    👁 View details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Change Orders Section */}
        <div className="ipui-section-header ipui-section-spacing">
          <h2 className="ipui-section-title">Change Orders</h2>
        </div>

        {changeOrders.map((order) => (
          <div key={order.id} className="ipui-card">
            <div className="ipui-card-content border rounded-3">
              <div className="ipui-left-section">
                <div className="ipui-header-row">
                  <h3 className="ipui-title">{order.title}</h3>
                  <div className="ipui-amount-mobile">{order.amount}</div>
                </div>
                <p className="ipui-description">{order.description}</p>
                <div className="ipui-meta">
                  <span className="ipui-meta-item">Phase: {order.phase}</span>
                  <span className="ipui-meta-item">Due: {order.dueDate}</span>
                </div>
              </div>
              <div className="ipui-right-section">
                <div className="ipui-amount-desktop">{order.amount}</div>
                <span className="ipui-badge ipui-badge-warning">Pending approval</span>
                <div className="ipui-actions">
                  <button 
                    className="ipui-btn ipui-btn-success"
                    onClick={() => handleApproveOrder(order)}
                  >
                    ✓ Approve (e-sign)
                  </button>
                  <button 
                    className="ipui-btn ipui-btn-outline"
                    onClick={() => handleDownloadOrder(order)}
                  >
                    ⬇ Download PDF
                  </button>
                  <button 
                    className="ipui-btn ipui-btn-outline-danger"
                    onClick={() => handleRejectOrder(order)}
                  >
                    ✕ Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Invoice Payment Modal */}
      <Modal show={showInvoiceModal} onHide={() => setShowInvoiceModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Invoice Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInvoice && (
            <>
              <h5>{selectedInvoice.title}</h5>
              <p><strong>Description:</strong> {selectedInvoice.description}</p>
              <p><strong>Phase:</strong> {selectedInvoice.phase}</p>
              <p><strong>Due Date:</strong> {selectedInvoice.dueDate}</p>
              <p><strong>Amount:</strong> {selectedInvoice.amount}</p>
              <p><strong>Status:</strong> {selectedInvoice.status}</p>
              
              <hr />
              
              <h5 className="mb-3">Payment Information</h5>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Card Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="1234 5678 9012"
                    value={paymentForm.cardNumber}
                    onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Expiry Date</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="MM/YY"
                    value={paymentForm.expiryDate}
                    onChange={(e) => setPaymentForm({...paymentForm, expiryDate: e.target.value})}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>CVV</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="123"
                    value={paymentForm.cvv}
                    onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Name on Card</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="John Doe"
                    value={paymentForm.name}
                    onChange={(e) => setPaymentForm({...paymentForm, name: e.target.value})}
                  />
                </Form.Group>
              </Form>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInvoiceModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handlePaymentSubmit}>
            Pay {selectedInvoice?.amount}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Change Order Approval Modal */}
      <Modal show={showChangeOrderModal} onHide={() => setShowChangeOrderModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Change Order Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <>
              <h5>{selectedOrder.title}</h5>
              <p><strong>Description:</strong> {selectedOrder.description}</p>
              <p><strong>Phase:</strong> {selectedOrder.phase}</p>
              <p><strong>Due Date:</strong> {selectedOrder.dueDate}</p>
              <p><strong>Amount:</strong> {selectedOrder.amount}</p>
              <p><strong>Status:</strong> {selectedOrder.status}</p>
              
              <hr />
              
              <div className="mt-3">
                <p>By approving this change order, you confirm that:</p>
                <ul>
                  <li>The requested changes are within budget</li>
                  <li>The timeline for implementation is acceptable</li>
                  <li>You have reviewed all technical specifications</li>
                </ul>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowChangeOrderModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleApproveChangeOrder}>
            Approve Change Order
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ClientPayments;