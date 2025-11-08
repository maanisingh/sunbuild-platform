// EditUserModal.js
import React, { useState, useEffect } from "react";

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
  formGroup: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    boxSizing: "border-box",
  },
  radioGroup: {
    display: "flex",
    gap: "15px",
  },
  submitButton: {
    backgroundColor: "#ffc107",
    border: "none",
    borderRadius: "8px",
    padding: "10px 20px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "15px",
    width: "100%",
  },
};

const EditUserModal = ({ isOpen, onClose, user, onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    status: "",
    userType: "",
  });

  useEffect(() => {
    if (user) {
      // Pre-populate form when user prop changes (modal opens/updates)
      setFormData({
        fullName: user.name || "",
        organization: user.organization || "",
        email: user.email || "",
        phone: user.phone || "",
        status: user.status || "Active",
        userType: user.role || "Project Manager",
      });
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "radio" ? (checked ? value : prev[name]) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass the userId along with the updated form data
    onSubmit({ ...formData, userId: user.userId });
    onClose();
  };

  return (
    <div style={ModalStyles.overlay}>
      <div style={ModalStyles.modal}>
        <div style={ModalStyles.header}>
          <h2>Edit User: {user.name}</h2>
          <button style={ModalStyles.closeButton} onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={ModalStyles.formGroup}>
            <label style={ModalStyles.label}>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              style={ModalStyles.input}
            />
          </div>

          <div style={ModalStyles.formGroup}>
            <label style={ModalStyles.label}>Organization</label>
            <input
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              style={ModalStyles.input}
            />
          </div>

          <div style={ModalStyles.formGroup}>
            <label style={ModalStyles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={ModalStyles.input}
            />
          </div>

          <div style={ModalStyles.formGroup}>
            <label style={ModalStyles.label}>Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              style={ModalStyles.input}
            />
          </div>

          <div style={ModalStyles.formGroup}>
            <label style={ModalStyles.label}>Status</label>
            <div style={ModalStyles.radioGroup}>
              <label>
                <input
                  type="radio"
                  name="status"
                  value="Active"
                  checked={formData.status === "Active"}
                  onChange={handleChange}
                />{" "}
                Active
              </label>
              <label>
                <input
                  type="radio"
                  name="status"
                  value="Inactive"
                  checked={formData.status === "Inactive"}
                  onChange={handleChange}
                />{" "}
                Inactive
              </label>
            </div>
          </div>

          <div style={ModalStyles.formGroup}>
            <label style={ModalStyles.label}>User Type</label>
            <select
              name="userType"
              value={formData.userType}
              onChange={handleChange}
              required
              style={ModalStyles.select}
            >
              <option value="Project Manager">Project Manager</option>
              <option value="Sales Manager">Sales Manager</option>
              <option value="Subcontractor">Subcontractor</option>
              <option value="Owner">Owner</option>
            </select>
          </div>

          <button type="submit" style={ModalStyles.submitButton}>
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;