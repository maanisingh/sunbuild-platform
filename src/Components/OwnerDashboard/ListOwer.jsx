import React, { useState } from "react";
import AddUser from "./AddUser"; // Import AddUser component
import EditUserModal from "./EditUserModal"; // Import EditUserModal component
import ViewUserModal from "./ViewUserModal"; // Import ViewUserModal component

const ListOwer = () => {
  const [search, setSearch] = useState("");
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [showViewUserModal, setShowViewUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([
    {
      userId: 1,
      name: "Sarah Johnson",
      email: "sarah@sunview.com",
      status: "Active",
      role: "Project Manager",
      projects: 4,
      last: "2 hours ago",
      organization: "Aspen Homes",
      phone: "555-123-4567"
    },
    {
      userId: 2,
      name: "Michael Lee",
      email: "michael@sunview.com",
      status: "Active",
      role: "Project Manager",
      projects: 3,
      last: "3 hours ago",
      organization: "Aspen Homes",
      phone: "555-987-6543"
    },
  ]);

  // Additional state for modals/cards
  const [showBulkEditModal, setShowBulkEditModal] = useState(false);
  const [showImportUsersModal, setShowImportUsersModal] = useState(false);
  const [showExportReportModal, setShowExportReportModal] = useState(false);
  const [showQualityRiskModal, setShowQualityRiskModal] = useState(false);
  const [showDepositsModal, setShowDepositsModal] = useState(false);
  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const [showAllInsightsModal, setShowAllInsightsModal] = useState(false);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddUser = (newUser) => {
    // Add the new user to the users array
    const userToAdd = {
      userId: users.length + 1, // Generate a new ID
      name: newUser.fullName,
      email: newUser.email,
      status: newUser.status,
      role: newUser.userType,
      projects: 0,
      last: "Just now",
      organization: newUser.organization,
      phone: newUser.phone
    };
    
    setUsers([...users, userToAdd]);
    // Here you would also typically make an API call to save the user to your backend
  };

  const handleEditUser = (updatedUserData) => {
    // Update the user in the users array
    setUsers(users.map(user => 
      user.userId === updatedUserData.userId 
        ? {
            ...user,
            name: updatedUserData.fullName,
            email: updatedUserData.email,
            status: updatedUserData.status,
            role: updatedUserData.userType,
            organization: updatedUserData.organization,
            phone: updatedUserData.phone
          }
        : user
    ));
    // Here you would also typically make an API call to update the user in your backend
  };

  const openEditModal = (user) => {
    setSelectedUser(user);
    setShowEditUserModal(true);
  };

  const openViewModal = (user) => {
    setSelectedUser(user);
    setShowViewUserModal(true);
  };

  // Quick Actions handlers
  const handleBulkEdit = () => {
    setShowBulkEditModal(true);
  };

  const handleImportUsers = () => {
    setShowImportUsersModal(true);
  };

  const handleExportReport = () => {
    setShowExportReportModal(true);
  };

  // Insights handlers
  const handleQualityRisk = () => {
    setShowQualityRiskModal(true);
  };

  const handleDeposits = () => {
    setShowDepositsModal(true);
  };

  const handleDocuments = () => {
    setShowDocumentsModal(true);
  };

  const handleViewAllInsights = () => {
    setShowAllInsightsModal(true);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Inter", sans-serif;
        }

        .org-page {
          padding: 20px;
          background: #fff;
          color: #222;
          max-width: 1100px;
          margin: auto;
        }

        /* Header */
        .org-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fffbeb;
          border-radius: 10px;
          padding: 15px 20px;
          border: 1px solid #f3e8c9;
          margin-bottom: 20px;
        }
        .org-header-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .org-icon {
          background: #a020f0;
          color: #fff;
          padding: 8px;
          border-radius: 8px;
        }
        .org-header span {
          font-weight: 600;
        }
        .org-dropdown {
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          cursor: pointer;
        }

        /* Stats */
        .org-stats {
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 20px;
          margin-bottom: 25px;
        }
        .org-stats h3 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .org-stats-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: #555;
        }
        .org-stats-item {
          display: flex;
          justify-content: space-between;
        }

        /* Internal Users */
        .org-users-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }
        .org-user-search {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .org-search-box {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 8px 12px;
          outline: none;
          width: 180px;
        }
        .org-add-btn {
          background: #ffc107;
          border: none;
          border-radius: 8px;
          padding: 8px 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        /* User Card */
        .org-user-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 18px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }
        .org-user-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .org-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #a020f0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 18px;
        }
        .org-user-info h4 {
          font-size: 1rem;
          font-weight: 600;
        }
        .org-user-info p {
          font-size: 0.9rem;
          color: #666;
        }

        .org-user-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .org-badge {
          padding: 5px 10px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 0.85rem;
        }
        .org-active {
          background: #ffc107;
          color: #222;
        }
        .org-role {
          border: 2px solid #a020f0;
          color: #a020f0;
          background: #fff;
        }
        .org-projects {
          font-weight: 500;
        }
        .org-last {
          font-size: 0.9rem;
          color: #555;
        }
        .org-actions {
          display: flex;
          gap: 6px;
        }
        .org-icon-btn {
          background: #fff;
          border: 1px solid #eee;
          border-radius: 8px;
          padding: 6px 8px;
          cursor: pointer;
        }

        /* Quick Actions */
        .org-actions-section {
          margin-top: 25px;
        }
        .org-actions-section h3 {
          font-size: 1.1rem;
          margin-bottom: 10px;
          font-weight: 600;
        }
        .org-quick-card {
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 15px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
          cursor: pointer;
        }
        .org-quick-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .org-plus-btn {
          background: #589be2;
          color: #fff;
          border: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 18px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .org-plus-btn:hover {
          background: #4a8ad0;
          transform: scale(1.05);
          box-shadow: 0 3px 6px rgba(0,0,0,0.15);
        }

        .org-plus-btn:active {
          transform: scale(0.95);
        }

        .org-plus-btn:focus {
          outline: 2px solid #a3d0ff;
          outline-offset: 2px;
        }

        /* Insights */
        .org-insights-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 25px;
          margin-bottom: 12px;
        }
        .org-insight-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 12px;
        }
        .org-insight-card {
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }
        .org-insight-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .org-insight-level {
          font-size: 0.75rem;
          padding: 3px 6px;
          border-radius: 4px;
          font-weight: 600;
        }
        .org-insight-level.high {
          background: #ffebee;
          color: #c62828;
        }
        .org-insight-level.medium {
          background: #fff8e1;
          color: #ff8f00;
        }
        .org-insight-level.new {
          background: #e8f5e9;
          color: #2e7d32;
        }
        .org-insight-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .org-insight-title {
          font-weight: 600;
        }
        .org-insight-description {
          font-size: 0.85rem;
          color: #666;
        }
        .org-insight-action {
          color: #007bff;
          font-weight: 600;
          cursor: pointer;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          background-color: white;
          border-radius: 10px;
          padding: 20px;
          max-width: 600px;
          width: 90%;
          max-height: 80vh;
          overflow-y: auto;
        }

        /* Insight Popup Style - matching image */
        .insight-popup {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
          width: 380px;
          z-index: 1000;
          overflow: hidden;
        }

        .insight-popup-header {
          background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #e0e0e0;
        }

        .insight-popup-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #333;
        }

        .insight-popup-status {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }

        .insight-popup-status.high {
          background: #ffebee;
          color: #c62828;
        }

        .insight-popup-status.medium {
          background: #fff8e1;
          color: #ff8f00;
        }

        .insight-popup-status.new {
          background: #e8f5e9;
          color: #2e7d32;
        }

        .insight-popup-body {
          padding: 20px;
        }

        .insight-popup-summary {
          margin-bottom: 15px;
          font-size: 0.95rem;
          color: #555;
          line-height: 1.5;
        }

        .insight-popup-details {
          background: #f9f9f9;
          border-radius: 8px;
          padding: 12px;
          margin-bottom: 20px;
        }

        .insight-popup-details-title {
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 8px;
          color: #333;
        }

        .insight-popup-details-text {
          font-size: 0.85rem;
          color: #666;
          line-height: 1.4;
        }

        .insight-popup-footer {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          padding: 0 20px 20px;
        }

        .insight-popup-btn {
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 500;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
        }

        .insight-popup-btn-close {
          background: #f1f1f1;
          color: #333;
        }

        .insight-popup-btn-close:hover {
          background: #e1e1e1;
        }

        .insight-popup-btn-primary {
          background: #a020f0;
          color: white;
        }

        .insight-popup-btn-primary:hover {
          background: #8a1dc9;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .modal-title {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .modal-close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #666;
        }

        .form-group {
          margin-bottom: 15px;
        }

        .form-label {
          display: block;
          margin-bottom: 5px;
          font-weight: 500;
        }

        .form-input {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          outline: none;
        }

        .form-select {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          outline: none;
        }

        .form-button {
          background: #a020f0;
          color: white;
          border: none;
          border-radius: 6px;
          padding: 10px 15px;
          cursor: pointer;
          font-weight: 500;
        }

        .form-button:hover {
          background: #8a1dc9;
        }

        .form-button-secondary {
          background: #f1f1f1;
          color: #333;
          border: none;
          border-radius: 6px;
          padding: 10px 15px;
          cursor: pointer;
          font-weight: 500;
          margin-left: 10px;
        }

        /* Icon styles */
        .action-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #f0f0f0;
          margin-right: 8px;
          font-size: 14px;
        }

        .insight-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          font-size: 18px;
        }

        .quality-risk-icon {
          background: #ffebee;
          color: #c62828;
        }

        .deposits-icon {
          background: #fff8e1;
          color: #ff8f00;
        }

        .documents-icon {
          background: #e8f5e9;
          color: #2e7d32;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .org-users-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
          .org-user-search {
            width: 100%;
            flex-direction: column;
          }
          .org-search-box {
            width: 100%;
          }
          .org-user-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          
          .insight-popup {
            width: 90%;
            max-width: 380px;
          }
        }
      `}</style>

      <div className="org-page">
        {/* Header */}
        <div className="org-header">
          <div className="org-header-left">
            <div className="org-icon">🏢</div>
            <span>Organization Management</span>
          </div>
          <div className="org-dropdown">⌄</div>
        </div>

        {/* User Statistics */}
        <div className="org-stats">
          <h3>User Statistics</h3>
          <div className="org-stats-list">
            <div className="org-stats-item">
              <span>Active Users</span>
              <span>{users.filter(u => u.status === 'Active').length}</span>
            </div>
            <div className="org-stats-item">
              <span>Inactive Users</span>
              <span>{users.filter(u => u.status === 'Inactive').length}</span>
            </div>
            <div className="org-stats-item">
              <span>Project Managers</span>
              <span>{users.filter(u => u.role === 'Project Manager').length}</span>
            </div>
            <div className="org-stats-item">
              <span>Subcontractors</span>
              <span>{users.filter(u => u.role === 'Subcontractor').length}</span>
            </div>
          </div>
        </div>

        {/* Internal Users */}
        <div className="org-users-header">
          <h3>Internal Users and Roles</h3>
          <div className="org-user-search">
            <input
              type="text"
              placeholder="Search..."
              className="org-search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button 
              className="org-add-btn"
              onClick={() => setShowAddUserModal(true)}
            >
              ➕ Add User
            </button>
          </div>
        </div>

        {filteredUsers.map((u, i) => (
          <div key={i} className="org-user-card">
            <div className="org-user-left">
              <div className="org-avatar">{u.name.split(' ').map(n => n[0]).join('')}</div>
              <div className="org-user-info">
                <h4>{u.name}</h4>
                <p>{u.email}</p>
              </div>
            </div>
            <div className="org-user-right">
              <span className="org-badge org-active">{u.status}</span>
              <span className="org-badge org-role">{u.role}</span>
              <span className="org-projects">{u.projects} Projects</span>
              <span className="org-last">Last: {u.last}</span>
              <div className="org-actions">
                <button 
                  className="org-icon-btn"
                  onClick={() => openViewModal(u)}
                >
                  👁
                </button>
                <button 
                  className="org-icon-btn"
                  onClick={() => openEditModal(u)}
                >
                  ✏
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Quick Actions */}
        <div className="org-actions-section">
          <h3>Quick Actions</h3>
          <div 
            className="org-quick-card"
            onClick={() => setShowAddUserModal(true)}
          >
            <div className="org-quick-left">
              <div className="action-icon">👤</div> 
              <strong>Add Users</strong>
            </div>
            <button className="org-plus-btn">+</button>
          </div>
          <div 
            className="org-quick-card"
            onClick={handleBulkEdit}
          >
            <div className="org-quick-left">
              <div className="action-icon">✏️</div> 
              <strong>Bulk Edit</strong>
            </div>
            <button className="org-plus-btn">+</button>
          </div>
          <div 
            className="org-quick-card"
            onClick={handleImportUsers}
          >
            <div className="org-quick-left">
              <div className="action-icon">📥</div> 
              <strong>Import Users</strong>
            </div>
            <button className="org-plus-btn">+</button>
          </div>
          <div 
            className="org-quick-card"
            onClick={handleExportReport}
          >
            <div className="org-quick-left">
              <div className="action-icon">📊</div> 
              <strong>Export Report</strong>
            </div>
            <button className="org-plus-btn">+</button>
          </div>
        </div>

        {/* Insights */}
        <div className="org-insights-header">
          <h3>AI Insights & Recommendations</h3>
          <a 
            href="#" 
            className="org-insight-action"
            onClick={(e) => {
              e.preventDefault();
              handleViewAllInsights();
            }}
          >
            View All
          </a>
        </div>
        <div className="org-insight-list">
          <div className="org-insight-card">
            <div className="org-insight-left">
              <div className="insight-icon quality-risk-icon">⚠️</div>
              <div className="org-insight-content">
                <div className="org-insight-title">Quality Risk</div>
                <div className="org-insight-description">High risk of quality issues in ongoing projects</div>
              </div>
              <span className="org-insight-level high">HIGH</span>
            </div>
            <span 
              className="org-insight-action"
              onClick={handleQualityRisk}
            >
              View
            </span>
          </div>
          <div className="org-insight-card">
            <div className="org-insight-left">
              <div className="insight-icon deposits-icon">💰</div>
              <div className="org-insight-content">
                <div className="org-insight-title">Deposits</div>
                <div className="org-insight-description">$245k in client deposits expected</div>
              </div>
              <span className="org-insight-level medium">MEDIUM</span>
            </div>
            <span 
              className="org-insight-action"
              onClick={handleDeposits}
            >
              Process
            </span>
          </div>
          <div className="org-insight-card">
            <div className="org-insight-left">
              <div className="insight-icon documents-icon">📄</div>
              <div className="org-insight-content">
                <div className="org-insight-title">Documents</div>
                <div className="org-insight-description">3 permit applications require attention</div>
              </div>
              <span className="org-insight-level new">NEW</span>
            </div>
            <span 
              className="org-insight-action"
              onClick={handleDocuments}
            >
              Review
            </span>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      <AddUser 
        isOpen={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
        onSubmit={handleAddUser}
      />

      {/* Edit User Modal */}
      <EditUserModal 
        isOpen={showEditUserModal}
        onClose={() => setShowEditUserModal(false)}
        user={selectedUser}
        onSubmit={handleEditUser}
      />

      {/* View User Modal */}
      <ViewUserModal 
        isOpen={showViewUserModal}
        onClose={() => setShowViewUserModal(false)}
        user={selectedUser}
      />

      {/* Bulk Edit Modal */}
      {showBulkEditModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Bulk Edit Users</h2>
              <button className="modal-close" onClick={() => setShowBulkEditModal(false)}>×</button>
            </div>
            <div className="form-group">
              <label className="form-label">Select Users</label>
              <select className="form-select" multiple>
                {users.map(user => (
                  <option key={user.userId} value={user.userId}>{user.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Update Status</label>
              <select className="form-select">
                <option value="">Select Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Update Role</label>
              <select className="form-select">
                <option value="">Select Role</option>
                <option value="Project Manager">Project Manager</option>
                <option value="Subcontractor">Subcontractor</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <div className="form-group">
              <button className="form-button" onClick={() => setShowBulkEditModal(false)}>Apply Changes</button>
              <button className="form-button-secondary" onClick={() => setShowBulkEditModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Import Users Modal */}
      {showImportUsersModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Import Users</h2>
              <button className="modal-close" onClick={() => setShowImportUsersModal(false)}>×</button>
            </div>
            <div className="form-group">
              <label className="form-label">Upload CSV File</label>
              <input type="file" className="form-input" accept=".csv" />
            </div>
            <div className="form-group">
              <p>CSV format should include: Name, Email, Role, Status, Organization, Phone</p>
            </div>
            <div className="form-group">
              <button className="form-button" onClick={() => setShowImportUsersModal(false)}>Import Users</button>
              <button className="form-button-secondary" onClick={() => setShowImportUsersModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Export Report Modal */}
      {showExportReportModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Export Report</h2>
              <button className="modal-close" onClick={() => setShowExportReportModal(false)}>×</button>
            </div>
            <div className="form-group">
              <label className="form-label">Report Type</label>
              <select className="form-select">
                <option value="users">User Report</option>
                <option value="projects">Project Report</option>
                <option value="activity">Activity Report</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date Range</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input type="date" className="form-input" />
                <input type="date" className="form-input" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Format</label>
              <select className="form-select">
                <option value="pdf">PDF</option>
                <option value="excel">Excel</option>
                <option value="csv">CSV</option>
              </select>
            </div>
            <div className="form-group">
              <button className="form-button" onClick={() => setShowExportReportModal(false)}>Generate Report</button>
              <button className="form-button-secondary" onClick={() => setShowExportReportModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Quality Risk Popup - New Style */}
      {showQualityRiskModal && (
        <div className="modal-overlay">
          <div className="insight-popup">
            <div className="insight-popup-header">
              <div className="insight-popup-title">Quality Risk</div>
              <div className="insight-popup-status high">HIGH</div>
            </div>
            <div className="insight-popup-body">
              <div className="insight-popup-summary">
                Weather conditions may affect concrete quality in ongoing projects
              </div>
              <div className="insight-popup-details">
                <div className="insight-popup-details-title">Details</div>
                <div className="insight-popup-details-text">
                  Heavy rain is expected within the next 48 hours. We recommend postponing concrete pouring to prevent structural integrity issues and ensure project quality standards are maintained.
                </div>
              </div>
            </div>
            <div className="insight-popup-footer">
              <button className="insight-popup-btn insight-popup-btn-close" onClick={() => setShowQualityRiskModal(false)}>
                Close
              </button>
              <button className="insight-popup-btn insight-popup-btn-primary" onClick={() => setShowQualityRiskModal(false)}>
                View Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deposits Popup - New Style */}
      {showDepositsModal && (
        <div className="modal-overlay">
          <div className="insight-popup">
            <div className="insight-popup-header">
              <div className="insight-popup-title">Deposits</div>
              <div className="insight-popup-status medium">MEDIUM</div>
            </div>
            <div className="insight-popup-body">
              <div className="insight-popup-summary">
                $245k in client deposits expected for upcoming milestones
              </div>
              <div className="insight-popup-details">
                <div className="insight-popup-details-title">Details</div>
                <div className="insight-popup-details-text">
                  Two major projects have payment milestones due this month. Project Alpha ($125k) due June 15 and Project Beta ($120k) due June 20. Send reminders to clients to ensure timely payments.
                </div>
              </div>
            </div>
            <div className="insight-popup-footer">
              <button className="insight-popup-btn insight-popup-btn-close" onClick={() => setShowDepositsModal(false)}>
                Close
              </button>
              <button className="insight-popup-btn insight-popup-btn-primary" onClick={() => setShowDepositsModal(false)}>
                Process
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Documents Popup - New Style */}
      {showDocumentsModal && (
        <div className="modal-overlay">
          <div className="insight-popup">
            <div className="insight-popup-header">
              <div className="insight-popup-title">Documents</div>
              <div className="insight-popup-status new">NEW</div>
            </div>
            <div className="insight-popup-body">
              <div className="insight-popup-summary">
                3 permit applications require your attention
              </div>
              <div className="insight-popup-details">
                <div className="insight-popup-details-title">Details</div>
                <div className="insight-popup-details-text">
                  Building permit for Project Alpha is under review. Electrical permit for Project Beta requires additional documentation. Plumbing permit for Project Gamma is pending submission. Review and update as needed.
                </div>
              </div>
            </div>
            <div className="insight-popup-footer">
              <button className="insight-popup-btn insight-popup-btn-close" onClick={() => setShowDocumentsModal(false)}>
                Close
              </button>
              <button className="insight-popup-btn insight-popup-btn-primary" onClick={() => setShowDocumentsModal(false)}>
                Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* All Insights Modal */}
      {showAllInsightsModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">All AI Insights & Recommendations</h2>
              <button className="modal-close" onClick={() => setShowAllInsightsModal(false)}>×</button>
            </div>
            <div className="form-group">
              <h3>High Priority</h3>
              <div style={{ marginBottom: '15px' }}>
                <div style={{ padding: '10px', border: '1px solid #eee', borderRadius: '6px', marginBottom: '10px' }}>
                  <h4>Quality Risk</h4>
                  <p>High risk of quality issues in ongoing projects</p>
                  <p>Priority: <span style={{ color: '#c62828', fontWeight: 'bold' }}>HIGH</span></p>
                </div>
              </div>
            </div>
            <div className="form-group">
              <h3>Medium Priority</h3>
              <div style={{ marginBottom: '15px' }}>
                <div style={{ padding: '10px', border: '1px solid #eee', borderRadius: '6px', marginBottom: '10px' }}>
                  <h4>Deposits</h4>
                  <p>$245k in client deposits expected</p>
                  <p>Priority: <span style={{ color: '#ff8f00', fontWeight: 'bold' }}>MEDIUM</span></p>
                </div>
              </div>
            </div>
            <div className="form-group">
              <h3>New Items</h3>
              <div style={{ marginBottom: '15px' }}>
                <div style={{ padding: '10px', border: '1px solid #eee', borderRadius: '6px', marginBottom: '10px' }}>
                  <h4>Documents</h4>
                  <p>3 permit applications require attention</p>
                  <p>Priority: <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>NEW</span></p>
                </div>
              </div>
            </div>
            <div className="form-group">
              <button className="form-button" onClick={() => setShowAllInsightsModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ListOwer;