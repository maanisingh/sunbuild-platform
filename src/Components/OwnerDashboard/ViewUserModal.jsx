// ViewUserModal.js
import React from "react";

const ModalStyles = {
  overlay: {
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
    padding: "30px",
    borderRadius: "10px",
    maxWidth: "500px",
    width: "90%",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
    position: "relative",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
  },
  detailItem: {
    marginBottom: "10px",
    padding: "8px 0",
    borderBottom: "1px solid #eee",
  },
  label: {
    fontWeight: "bold",
    marginRight: "10px",
    color: "#555",
  },
  value: {
    color: "#222",
  },
};

const ViewUserModal = ({ isOpen, onClose, user }) => {
  if (!isOpen || !user) return null;

  return (
    <div style={ModalStyles.overlay}>
      <div style={ModalStyles.modal}>
        <div style={ModalStyles.header}>
          <h2>User Details: {user.name}</h2>
          <button style={ModalStyles.closeButton} onClick={onClose}>
            &times;
          </button>
        </div>

        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>Full Name:</span>
          <span style={ModalStyles.value}>{user.name}</span>
        </div>
        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>Email:</span>
          <span style={ModalStyles.value}>{user.email}</span>
        </div>
        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>Organization:</span>
          <span style={ModalStyles.value}>{user.organization}</span>
        </div>
        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>Phone:</span>
          <span style={ModalStyles.value}>{user.phone}</span>
        </div>
        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>Status:</span>
          <span style={ModalStyles.value}>{user.status}</span>
        </div>
        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>User Type:</span>
          <span style={ModalStyles.value}>{user.role}</span>
        </div>
        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>Projects:</span>
          <span style={ModalStyles.value}>{user.projects}</span>
        </div>
        <div style={ModalStyles.detailItem}>
          <span style={ModalStyles.label}>Last Activity:</span>
          <span style={ModalStyles.value}>{user.last}</span>
        </div>
      </div>
    </div>
  );
};

export default ViewUserModal;