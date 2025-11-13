// src/Components/OwnerDashboard/ProjectManagement.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Button, ProgressBar, Badge } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faList, faFolderOpen, faCheck } from '@fortawesome/free-solid-svg-icons';
import AddProjectModal from './AddProjectModal'; // Ensure this file exists
import AddChangeOrderModal from './AddChangeOrderModal'; // Ensure this file exists
import ChangedOrderModal from './ChangedOrderModal'; // Ensure this file exists

const ProjectManagement = () => {
  // State for modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showChangeOrderModal, setShowChangeOrderModal] = useState(false);
  const [showViewChangeOrdersModal, setShowViewChangeOrdersModal] = useState(false);
  
  // NEW: State to store selections for all projects
  const [projectSelections, setProjectSelections] = useState({});
  
  // Hook to get navigation and location
  const navigate = useNavigate();
  const location = useLocation();
  
  // Dummy project data
  const projects = [
    { name: "Sunbuild Custom View", manager: "udbhav", client: "udbhav", progress: 0, budget: "$54,761", deadline: "12/04/25", status: "Active" },
    { name: "Willow Creek", manager: "Wind Taller", client: " Wind Taller", progress: 0, budget: "$11,250,000", deadline: "10/24/25", status: "Active" },
    { name: "Parklane", manager: "Wind Taller", client: " Wind Taller", progress: 0, budget: "$1,200,000", deadline: "10/17/25", status: "Active" },
    { name: "Aspen Meadows", manager: "Wind Taller", client: " Wind Taller", progress: 0, budget: "$550,000", deadline: "10/17/25", status: "Active" },
    { name: "KasasTest", manager: "udbhav", client: "udbhav", progress: 0, budget: "$123,454,324", deadline: "10/14/25", status: "Active" },
    { name: "Test", manager: "udbhav", client: "udbhav", progress: 0, budget: "$222", deadline: "10/20/25", status: "Test" }
  ];

  // Check if we're returning from selections page with data
  useEffect(() => {
    if (location.state && location.state.selections && location.state.projectName) {
      setProjectSelections(prev => ({
        ...prev,
        [location.state.projectName]: location.state.selections
      }));
      // Clear the state to prevent re-adding on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleViewProject = (project) => {
    navigate(`/project-management-owner/${encodeURIComponent(project.name)}`);
  };

  // Function to open the ADD selections form page
  const handleOpenSelections = (project) => {
    navigate(`/selections/${encodeURIComponent(project.name)}`, {
      state: { 
        projectName: project.name,
        existingSelections: projectSelections[project.name] || null
      }
    });
  };

  // NEW: Function to open the VIEW selections page
  const handleViewSelections = (project) => {
    navigate(`/view-selections/${encodeURIComponent(project.name)}`, {
      state: { 
        projectName: project.name,
        existingSelections: projectSelections[project.name] || null
      }
    });
  };

  const handleAddProject = () => setShowAddModal(true);
  const handleCloseModal = () => setShowAddModal(false);

  const handleOpenChangeOrder = () => setShowChangeOrderModal(true);
  const handleCloseChangeOrder = () => setShowChangeOrderModal(false);
  const handleOpenViewChangeOrders = () => setShowViewChangeOrdersModal(true);
  const handleCloseViewChangeOrders = () => setShowViewChangeOrdersModal(false);

  // Function to check if a project has selections
  const hasSelections = (projectName) => {
    return projectSelections[projectName] && Object.keys(projectSelections[projectName]).length > 0;
  };

  // Function to get count of sections with selections
  const getSelectionsCount = (projectName) => {
    if (!projectSelections[projectName]) return 0;
    return Object.keys(projectSelections[projectName]).length;
  };

  return (
    <div className="mb-4">
      {/* Job Statistics */}
      <div className="p-3 mb-3" style={{ backgroundColor: '#fff', border: '1px solid #e9ecef', borderRadius: '8px' }}>
        <h6 className="fw-bold mb-2">Job Statistics</h6>
        <div className="d-flex justify-content-between mb-1"><span>Active Projects</span><span>5</span></div>
        <div className="d-flex justify-content-between mb-1"><span>Completed</span><span>0</span></div>
        <div className="d-flex justify-content-between mb-1"><span>In Planning</span><span>0</span></div>
        <div className="d-flex justify-content-between"><span>Upcoming Deadlines</span><span>1</span></div>
      </div>

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Project Management & Setup</h5>
        <Button variant="warning" size="sm" className="d-flex align-items-center gap-1" onClick={handleAddProject}>
          <FontAwesomeIcon icon={faPlus} /> Add Project
        </Button>
      </div>

      {/* Render All Projects */}
      {projects.map((project, index) => (
        <div key={index} className="p-3 mb-3" style={{ border: index === 0 ? '2px dotted #dc3545' : index === 1 ? '2px dotted #0d6efd' : '2px dotted #6c757d', borderRadius: '8px', backgroundColor: '#fff', position: 'relative' }}>
          {/* Project Name */}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h6 className="fw-bold text-primary mb-1 cursor-pointer" style={{ fontSize: '1.2rem' }} onClick={() => handleViewProject(project)}>
                {project.name}
              </h6>
              <div className="small text-muted mb-1"><strong>Project Manager:</strong> {project.manager}</div>
              <div className="small text-muted"><strong>Client Name:</strong> {project.client}</div>
            </div>
            <Button variant={project.status === "Active" ? "warning" : project.status === "Test" ? "info" : "secondary"} size="sm" className="fw-bold" style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
              {project.status}
            </Button>
          </div>

          {/* Progress, Budget, Deadline */}
          <div className="row g-3 mb-3">
            <Col md={6}><div><div className="small fw-medium mb-1">Progress</div><ProgressBar now={project.progress} variant="primary" label={`${project.progress}%`} /></div></Col>
            <Col md={3}><div><div className="small fw-medium mb-1">Budget Utilization</div><div className="fw-bold">{project.budget}</div><div className="small text-muted">Utilized/Budget</div></div></Col>
            <Col md={3}><div><div className="small fw-medium mb-1">Deadline</div><div className="fw-bold">{project.deadline}</div></div></Col>
          </div>

          {/* Selections Status */}
          {hasSelections(project.name) && (
            <div className="mb-3 p-2 bg-light rounded">
              <div className="d-flex align-items-center">
                <FontAwesomeIcon icon={faCheck} className="text-success me-2" />
                <span className="small fw-medium">Selections completed for {getSelectionsCount(project.name)} sections</span>
              </div>
              <div className="mt-1">
                {Object.keys(projectSelections[project.name]).map(section => (
                  <Badge key={section} bg="secondary" className="me-1 mb-1">{section}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="d-flex flex-wrap gap-2">
            <Button variant="warning" size="sm" onClick={handleOpenChangeOrder}>Add Change Order</Button>
            <Button variant="primary" size="sm" className="d-flex align-items-center gap-1" onClick={handleOpenViewChangeOrders}>
              <FontAwesomeIcon icon={faList} /> Change Orders
            </Button>
            <Button variant="warning" size="sm" className="ms-auto" onClick={() => handleOpenSelections(project)}>
              Add Selections
            </Button>
            {/* IMPORTANT: "Selections" button now calls handleViewSelections */}
            <Button variant="light" size="sm" className="d-flex align-items-center gap-1" onClick={() => handleViewSelections(project)}>
              <FontAwesomeIcon icon={faFolderOpen} /> Selections
              {hasSelections(project.name) && (
                <Badge bg="success" className="ms-1">{getSelectionsCount(project.name)}</Badge>
              )}
            </Button>
          </div>
        </div>
      ))}

      {/* Modals */}
      <AddProjectModal show={showAddModal} onHide={handleCloseModal} />
      <AddChangeOrderModal show={showChangeOrderModal} onHide={handleCloseChangeOrder} />
      <ChangedOrderModal show={showViewChangeOrdersModal} onHide={handleCloseViewChangeOrders} />
    </div>
  );
};

export default ProjectManagement;