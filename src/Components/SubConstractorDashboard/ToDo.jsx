import React, { useState } from 'react';
import './ToDo.css';
import { FaExclamationTriangle, FaDollarSign, FaFileAlt, FaTrash, FaUserTie } from "react-icons/fa";
import { Modal, Form, Button, Card } from 'react-bootstrap';

const ToDo = () => {
  // State for modals
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [editedTodo, setEditedTodo] = useState({
    title: '',
    location: '',
    assignedBy: '',
    dueDate: '',
    priority: 'MEDIUM'
  });

  // Initial todos with completed status
  const [todos, setTodos] = useState([
    {
      id: 1,
      title: "Electrical Rough-in - Units 12-14",
      location: "South Shore Estates",
      assignedBy: "Sarah Johnson",
      dueDate: "1/18/2024",
      priority: "HIGH",
      status: "IN PROGRESS",
      completed: false
    },
    {
      id: 2,
      title: "Electrical Rough-in - Units 12-14",
      location: "South Shore Estates",
      assignedBy: "Sarah Johnson",
      dueDate: "1/18/2024",
      priority: "MEDIUM",
      status: "IN PROGRESS",
      completed: false
    },
    {
      id: 3,
      title: "Electrical Rough-in - Units 12-14",
      location: "South Shore Estates",
      assignedBy: "Sarah Johnson",
      dueDate: "1/18/2024",
      priority: "LOW",
      status: "IN PROGRESS",
      completed: false
    }
  ]);

  const insights = [
    {
      id: 1,
      type: "Quality Risk",
      badge: "HIGH",
      badgeColor: "#ff4444",
      description: "Weather conditions may impact concrete...",
      action: "View Details",
      icon: "⚠️"
    },
    {
      id: 2,
      type: "Deposits",
      badge: "MEDIUM",
      badgeColor: "#4CAF50",
      description: "$224k in client deposits expected",
      action: "Process",
      icon: "✓"
    },
    {
      id: 3,
      type: "Documents",
      badge: "NEW",
      badgeColor: "#2196F3",
      description: "3 permit applications require",
      action: "Review",
      icon: "📄"
    }
  ];

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'tdui-priority-high';
      case 'MEDIUM':
        return 'tdui-priority-medium';
      case 'LOW':
        return 'tdui-priority-low';
      default:
        return '';
    }
  };

  const insightsData = [
    {
      id: 1,
      icon: <FaExclamationTriangle className="text-red-500" />,
      type: "Quality Risk",
      badge: "HIGH",
      badgeColor: "#FEE2E2",
      description: "Weather conditions may impact concrete",
      action: "View Details",
      details: "Heavy rain is expected in the next 48 hours. It is strongly recommended to postpone concrete pouring to prevent structural integrity damage and ensure project quality standards are met."
    },
    {
      id: 2,
      icon: <FaDollarSign className="text-green-500" />,
      type: "Deposits",
      badge: "MEDIUM",
      badgeColor: "#DCFCE7",
      description: "$245k in client deposits expected",
      action: "Process",
      details: "Customer deposits from Oceanview Condos and Lakeside Retail Park are awaiting processing. Processing these funds will update the project's financial status and unlock the next phase of funding."
    },
    {
      id: 3,
      icon: <FaFileAlt className="text-blue-500" />,
      type: "Documents",
      badge: "NEW",
      badgeColor: "#DBEAFE",
      description: "3 permit applications require review",
      action: "Review",
      details: "There are three new permit applications pending review: 1) Area C electrical permit, 2) Area D plumbing permit, 3) Area A final inspection. Please review and approve or request changes."
    },
  ];

  // Event handlers
  const handleMarkComplete = (todo) => {
    setSelectedTodo(todo);
    setShowCompleteModal(true);
  };

  const handleEdit = (todo) => {
    setSelectedTodo(todo);
    setEditedTodo({
      title: todo.title,
      location: todo.location,
      assignedBy: todo.assignedBy,
      dueDate: todo.dueDate,
      priority: todo.priority
    });
    setShowEditModal(true);
  };

  const handleConfirmComplete = () => {
    // Update the todo's completed status
    setTodos(todos.map(todo => 
      todo.id === selectedTodo.id 
        ? { ...todo, completed: true, status: "COMPLETED" }
        : todo
    ));
    setShowCompleteModal(false);
  };

  const handleDelete = (todoId) => {
    // Remove the todo from the list
    setTodos(todos.filter(todo => todo.id !== todoId));
  };

  const handleSaveEdit = () => {
    if (editedTodo.title && editedTodo.location && editedTodo.assignedBy && editedTodo.dueDate) {
      // Update the todo with edited values
      setTodos(todos.map(todo => 
        todo.id === selectedTodo.id 
          ? { ...todo, ...editedTodo }
          : todo
      ));
      setShowEditModal(false);
    } else {
      alert("Please fill all fields");
    }
  };

  const handleInsightClick = (insight) => {
    setSelectedInsight(insight);
    setShowInsightModal(true);
  };

  return (
    <div className="">
      <div className="">
        {/* Header */}
         <Card className="mb-4" style={{ backgroundColor: '#FFF8E1', border: 'none' }}>
                <Card.Body className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center">
                    <div className=" text-white rounded-3 p-2 me-3" style={{ backgroundColor: '#ea580c' }}>
                      <FaUserTie />
                    </div>
                    <span className="fw-bold">Subcontractor</span>
                  </div>
                  <select className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-0 focus:border-gray-300">
                    <option>Filter</option>
                    <option>All Projects</option>
                    <option>Active</option>
                    <option>Completed</option>
                  </select>
                </Card.Body>
              </Card>
        <div className="tdui-header">
          <h1 className="tdui-main-title">My To-Dos</h1>
        </div>

        {/* Todo Cards */}
        <div className="tdui-cards-section">
          {todos.map((todo) => (
            <div 
              key={todo.id} 
              className={`tdui-card ${todo.completed ? 'tdui-card-completed' : ''}`}
              style={{ 
                backgroundColor: todo.completed ? '#e8f5e9' : '',
                border: todo.completed ? '1px solid #c8e6c9' : ''
              }}
            >
              <div className="tdui-card-header">
                <div className="tdui-card-left">
                  <h3 className="tdui-card-title">{todo.title}</h3>
                  <p className="tdui-card-location">{todo.location}</p>
                  <p className="tdui-card-assigned">Assigned by: {todo.assignedBy}</p>
                </div>
                <div className="tdui-card-right">
                  <span className={`tdui-badge ${getPriorityClass(todo.priority)}`}>
                    {todo.priority}
                  </span>
                  <span className={`tdui-badge tdui-status-badge ${todo.completed ? 'tdui-completed-badge' : ''}`}>
                    {todo.status}
                  </span>
                </div>
              </div>
              <div className="tdui-card-footer">
                <span className="tdui-due-date">Due: {todo.dueDate}</span>
                <div className="tdui-card-actions">
                  {!todo.completed && (
                    <button 
                      className="tdui-btn tdui-btn-complete"
                      onClick={() => handleMarkComplete(todo)}
                    >
                      <span className="tdui-checkmark">✓</span> Mark Complete
                    </button>
                  )}
                  <button 
                    className="tdui-btn tdui-btn-edit"
                    onClick={() => handleEdit(todo)}
                  >
                    ✎
                  </button>
                  <button 
                    className="tdui-btn tdui-btn-delete"
                    onClick={() => handleDelete(todo.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insights Section */}
        <div className="ai-insights-section">
          <div className="ai-insights-header">
            <div className="ai-insights-title-wrapper">
              <span className="ai-bulb-icon">💡</span>
              <h2 className="ai-insights-title">AI Insights & Recommendations</h2>
            </div>
            <button className="ai-view-all-btn">View All</button>
          </div>

          <div className="ai-insights-cards">
            {insightsData.map((insight) => (
              <div key={insight.id} className="ai-insight-card">
                <div className="ai-insight-icon">{insight.icon}</div>
                <div className="ai-insight-content">
                  <div className="ai-insight-header-row">
                    <span className="ai-insight-type">{insight.type}</span>
                    <span
                      className="ai-insight-badge"
                      style={{ backgroundColor: insight.badgeColor }}
                    >
                      {insight.badge}
                    </span>
                  </div>
                  <p className="ai-insight-description">{insight.description}</p>
                </div>
                <button 
                  className="ai-insight-action"
                  onClick={() => handleInsightClick(insight)}
                >
                  {insight.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mark Complete Modal */}
      <Modal show={showCompleteModal} onHide={() => setShowCompleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Mark Task as Complete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to mark this task as complete?</p>
          <p><strong>Task:</strong> {selectedTodo?.title}</p>
          <p><strong>Location:</strong> {selectedTodo?.location}</p>
          <p><strong>Assigned by:</strong> {selectedTodo?.assignedBy}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCompleteModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleConfirmComplete}>
            Mark Complete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Task Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Task Title</Form.Label>
              <Form.Control
                type="text"
                value={editedTodo.title}
                onChange={(e) => setEditedTodo({...editedTodo, title: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                value={editedTodo.location}
                onChange={(e) => setEditedTodo({...editedTodo, location: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Assigned By</Form.Label>
              <Form.Control
                type="text"
                value={editedTodo.assignedBy}
                onChange={(e) => setEditedTodo({...editedTodo, assignedBy: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control
                type="text"
                value={editedTodo.dueDate}
                onChange={(e) => setEditedTodo({...editedTodo, dueDate: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Priority</Form.Label>
              <Form.Select
                value={editedTodo.priority}
                onChange={(e) => setEditedTodo({...editedTodo, priority: e.target.value})}
              >
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* AI Insight Details Modal */}
      <Modal show={showInsightModal} onHide={() => setShowInsightModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedInsight?.type}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInsight && (
            <>
              <p><strong>Status:</strong> <span className="badge" style={{ backgroundColor: selectedInsight.badgeColor, color: '#333' }}>{selectedInsight.badge}</span></p>
              <p><strong>Summary:</strong> {selectedInsight.description}</p>
              <p><strong>Details:</strong> {selectedInsight.details}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInsightModal(false)}>
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              alert(`Action '${selectedInsight?.action}' completed!`);
              setShowInsightModal(false);
            }}
          >
            {selectedInsight?.action}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ToDo;