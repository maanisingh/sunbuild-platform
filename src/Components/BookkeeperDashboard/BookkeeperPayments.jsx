import React, { useState } from "react";
import { FiDownload, FiPlus, FiEye, FiFileText, FiMoreHorizontal, FiX } from "react-icons/fi";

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
    details: "Payment for custom kitchen cabinets installation in the Brown Estate project.",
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
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  const handleViewPayment = (payment) => {
    setSelectedPayment(payment);
    setShowPaymentModal(true);
  };

  const handleViewDetails = (payment) => {
    setSelectedPayment(payment);
    setShowPaymentModal(true);
  };

  const handleMoreOptions = (payment) => {
    setNotificationMessage(`More options for payment ${payment.ref}`);
    setShowNotification(true);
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

  return (
    <div style={styles.page}>
      {/* Notification */}
      {showNotification && (
        <div style={styles.notification}>
          {notificationMessage}
        </div>
      )}

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerBadge}>Bookkeeper Dashboard</span>
      </div>

      {/* Summary Cards */}
      <div style={styles.cardsContainer}>
        <SummaryCard title="Outstanding AR" value="$72,250" icon="💲" />
        <SummaryCard title="Overdue Invoices" value="8" icon="⚠" />
        <SummaryCard title="Pending Bills" value="15" icon="📄" />
        <SummaryCard title="Cash on Hand" value="$158,750" icon="💰" />
        <SummaryCard title="Monthly Revenue" value="$420,000" icon="📈" trend="up" />
        <SummaryCard title="Monthly Expenses" value="$185,000" icon="📉" trend="down" />
      </div>

      {/* Payment Tracking */}
      <div style={styles.paymentTracking}>
        <div style={styles.paymentHeader}>
          <h2 style={{ margin: 0 }}>Payment Tracking</h2>
          <div>
           <button style={styles.exportButton} onClick={handleExport}>
  <FiDownload style={{ marginRight: 6 }} />
  Export
</button>
            <button style={styles.createButton} onClick={handleCreateInvoice}>
              <FiPlus style={{ marginRight: 6 }} />
              Create Invoice
            </button>
          </div>
        </div>

        {payments.map((p, i) => (
          <div key={i} style={styles.paymentCard}>
            <div style={styles.paymentInfo}>
              <p style={styles.paymentType}>{p.type}</p>
              <p style={styles.paymentClient}>{p.client}</p>
              <p style={styles.paymentDate}>{p.date}</p>
              <p style={styles.paymentRef}>Ref: {p.ref}</p>
            </div>
            <div style={styles.paymentAmountSection}>
              <p style={styles.paymentAmount}>{p.amount}</p>
              <p style={styles.paymentMethod}>{p.method}</p>
              <div style={styles.icons}>
                <FiEye title="View" style={styles.icon} onClick={() => handleViewPayment(p)} />
                <FiFileText title="Details" style={styles.icon} onClick={() => handleViewDetails(p)} />
                <FiMoreHorizontal title="More" style={styles.icon} onClick={() => handleMoreOptions(p)} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Insights & Recommendations */}
      <div style={styles.insightsContainer}>
        <h3 style={{ marginBottom: 16 }}>AI Insights & Recommendations</h3>
        <div style={styles.insightsGrid}>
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
      </div>

      {/* Payment Details Modal */}
      {showPaymentModal && selectedPayment && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2>Payment Details</h2>
              <FiX style={styles.closeIcon} onClick={() => setShowPaymentModal(false)} />
            </div>
            <div style={styles.modalContent}>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Payment Type:</span>
                <span style={styles.detailValue}>{selectedPayment.type}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Client:</span>
                <span style={styles.detailValue}>{selectedPayment.client}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Date:</span>
                <span style={styles.detailValue}>{selectedPayment.date}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Amount:</span>
                <span style={styles.detailValue}>{selectedPayment.amount}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Method:</span>
                <span style={styles.detailValue}>{selectedPayment.method}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Reference:</span>
                <span style={styles.detailValue}>{selectedPayment.ref}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Status:</span>
                <span style={styles.detailValue}>{selectedPayment.status}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Details:</span>
                <span style={styles.detailValue}>{selectedPayment.details}</span>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button style={styles.modalButton} onClick={() => setShowPaymentModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Insight Details Modal */}
      {showInsightModal && selectedInsight && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2>{selectedInsight.title}</h2>
              <FiX style={styles.closeIcon} onClick={() => setShowInsightModal(false)} />
            </div>
            <div style={styles.modalContent}>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Type:</span>
                <span style={styles.detailValue}>{selectedInsight.type}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Summary:</span>
                <span style={styles.detailValue}>{selectedInsight.detail}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Details:</span>
                <span style={styles.detailValue}>{selectedInsight.content}</span>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={styles.modalButton} 
                onClick={() => {
                  setNotificationMessage(`${selectedInsight.action} completed successfully`);
                  setShowNotification(true);
                  setShowInsightModal(false);
                  setTimeout(() => setShowNotification(false), 3000);
                }}
              >
                {selectedInsight.action}
              </button>
              <button style={styles.modalButtonSecondary} onClick={() => setShowInsightModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Invoice Modal */}
      {showInvoiceModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2>Create New Invoice</h2>
              <FiX style={styles.closeIcon} onClick={() => setShowInvoiceModal(false)} />
            </div>
            <div style={styles.modalContent}>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Client Name</label>
                <input type="text" style={styles.formInput} placeholder="Enter client name" />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Project</label>
                <input type="text" style={styles.formInput} placeholder="Enter project name" />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Amount</label>
                <input type="text" style={styles.formInput} placeholder="Enter amount" />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Due Date</label>
                <input type="date" style={styles.formInput} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Description</label>
                <textarea style={styles.formTextarea} rows="4" placeholder="Enter invoice description"></textarea>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button style={styles.modalButtonSecondary} onClick={() => setShowInvoiceModal(false)}>
                Cancel
              </button>
              <button 
                style={styles.modalButton} 
                onClick={() => {
                  setNotificationMessage("Invoice created successfully");
                  setShowNotification(true);
                  setShowInvoiceModal(false);
                  setTimeout(() => setShowNotification(false), 3000);
                }}
              >
                Create Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, icon, trend }) {
  const trendSymbol = trend === "up" ? "↑" : trend === "down" ? "↓" : "";
  const trendColor = trend === "up" ? "#16a34a" : trend === "down" ? "#dc2626" : "transparent";

  return (
    <div style={styles.summaryCard}>
      <div style={styles.summaryIcon}>{icon}</div>
      <p style={styles.summaryTitle}>{title}</p>
      <p style={styles.summaryValue}>
        {value} {trend && <span style={{ color: trendColor, fontWeight: "bold" }}>{trendSymbol}</span>}
      </p>
    </div>
  );
}

function InsightCard({ type, title, detail, action, onActionClick }) {
  const borderColors = {
    high: "#dc2626",
    medium: "#16a34a",
    new: "#2563eb",
  };
  const textColors = {
    high: "#b91c1c",
    medium: "#15803d",
    new: "#1d4ed8",
  };

  return (
    <div style={{ ...styles.insightCard, borderColor: borderColors[type], color: textColors[type] }}>
      <p style={{ fontWeight: "bold", marginBottom: 8 }}>{title}</p>
      <p style={{ marginBottom: 12 }}>{detail}</p>
      <button 
        style={{ ...styles.insightButton, color: textColors[type] }} 
        onClick={onActionClick}
      >
        {action}
      </button>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9fafb",
    minHeight: "100vh",
    padding: 20,
  },
  header: {
    backgroundColor: "#fff7ed",
    padding: 10,
    borderRadius: 8,
    marginBottom: 24,
    display: "inline-block",
  },
  headerBadge: {
    backgroundColor: "#f97316",
    color: "white",
    fontWeight: "600",
    padding: "6px 12px",
    borderRadius: 6,
    fontSize: 14,
  },
  cardsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 32,
  },
  summaryCard: {
    flex: "1 1 calc(16% - 16px)",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    boxShadow: "0 1px 4px rgb(0 0 0 / 0.1)",
    minWidth: 140,
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  summaryIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  summaryTitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: "600",
  },
  paymentTracking: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: 32,
  },
  paymentHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 16,
    flexWrap: "wrap",
    alignItems: "center",
  },
  exportButton: {
    border: "1px solid #d1d5db",
    backgroundColor: "white",
    color: "#374151",
    padding: "8px 16px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "600",
    display: "inline-flex",
    alignItems: "center",
    marginRight: 10,
  },
  createButton: {
    backgroundColor: "#fbbf24",
    border: "none",
    padding: "8px 16px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "600",
    display: "inline-flex",
    alignItems: "center",
    color: "white",
  },
  paymentCard: {
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-between",
    padding: "16px 0",
    flexWrap: "wrap",
  },
  paymentInfo: {
    flex: "1 1 60%",
  },
  paymentType: {
    fontWeight: "600",
    margin: "0 0 4px 0",
  },
  paymentClient: {
    margin: "0 0 4px 0",
  },
  paymentDate: {
    margin: "0 0 4px 0",
    color: "#6b7280",
    fontSize: 12,
  },
  paymentRef: {
    margin: 0,
    fontStyle: "italic",
    color: "#9ca3af",
    fontSize: 12,
  },
  paymentAmountSection: {
    flex: "1 1 30%",
    textAlign: "right",
  },
  paymentAmount: {
    fontWeight: "600",
    margin: "0 0 4px 0",
  },
  paymentMethod: {
    margin: "0 0 8px 0",
    color: "#6b7280",
    fontSize: 12,
  },
  icons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 12,
    color: "#6b7280",
  },
  icon: {
    cursor: "pointer",
    fontSize: 18,
  },
  insightsContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  insightsGrid: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
  },
  insightCard: {
    borderWidth: 2,
    borderStyle: "solid",
    borderRadius: 12,
    padding: 16,
    flex: "1 1 30%",
    minWidth: 240,
  },
  insightButton: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    textDecoration: "underline",
    padding: 0,
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "white",
    borderRadius: 8,
    width: "90%",
    maxWidth: "600px",
    maxHeight: "80vh",
    overflow: "auto",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderBottom: "1px solid #e5e7eb",
  },
  closeIcon: {
    cursor: "pointer",
    fontSize: 20,
  },
  modalContent: {
    padding: "20px",
  },
  detailRow: {
    display: "flex",
    marginBottom: "12px",
  },
  detailLabel: {
    fontWeight: "600",
    width: "120px",
    flexShrink: 0,
  },
  detailValue: {
    flex: 1,
  },
  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    padding: "16px 20px",
    borderTop: "1px solid #e5e7eb",
  },
  modalButton: {
    backgroundColor: "#fbbf24",
    border: "none",
    padding: "8px 16px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "600",
    marginLeft: "10px",
  },
  modalButtonSecondary: {
    backgroundColor: "white",
    border: "1px solid #d1d5db",
    color: "#374151",
    padding: "8px 16px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "600",
  },
  formGroup: {
    marginBottom: "16px",
  },
  formLabel: {
    display: "block",
    marginBottom: "6px",
    fontWeight: "600",
  },
  formInput: {
    width: "100%",
    padding: "8px 12px",
    border: "1px solid #d1d5db",
    borderRadius: 6,
  },
  formTextarea: {
    width: "100%",
    padding: "8px 12px",
    border: "1px solid #d1d5db",
    borderRadius: 6,
    resize: "vertical",
  },
  notification: {
    position: "fixed",
    top: "20px",
    right: "20px",
    backgroundColor: "#10b981",
    color: "white",
    padding: "12px 20px",
    borderRadius: "6px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    zIndex: 1000,
  },
};