// ProjectManagement.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, ProgressBar } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faList, faFolderOpen } from '@fortawesome/free-solid-svg-icons';
import AddProjectModal from './AddProjectModal'; // Import the modal component
import AddChangeOrderModal from './AddChangeOrderModal';
import ChangedOrderModal from './ChangedOrderModal';
import SelectionsPage from './SelectionPage';

const ProjectManagement = () => {
  // State for modal visibility
  const [showAddModal, setShowAddModal] = useState(false);
  const [showChangeOrderModal, setShowChangeOrderModal] = useState(false);
  const [showViewChangeOrdersModal, setShowViewChangeOrdersModal] = useState(false);
  // const [showProjectOverviewModal, setShowProjectOverviewModal] = useState(false);
  // const [selectedProject, setSelectedProject] = useState(null); // Track selected project

  // Dummy project data — 3 projects
  const projects = [
    {
      name: "Sunbuild Custom View",
      manager: "udbhav",
      client: "udbhav",
      progress: 0,
      budget: "$54,761",
      deadline: "12/04/25",
      status: "Active"
    },
    {
      name: "Willow Creek",
      manager: "Wind Taller",
      client: " Wind Taller",
      progress: 0,
      budget: "$11,250,000",
      deadline: "10/24/25",
      status: "Active"
    },
    {
      name: "Parklane",
      manager: "Wind Taller",
      client: " Wind Taller",
      progress: 0,
      budget: "$1,200,000",
      deadline: "10/17/25",
      status: "Active"
    },
    {
      name: "Aspen Meadows",
      manager: "Wind Taller",
      client: " Wind Taller",
      progress: 0,
      budget: "$550,000",
      deadline: "10/17/25",
      status: "Active"
    },
    {
      name: "KasasTest",
      manager: "udbhav",
      client: "udbhav",
      progress: 0,
      budget: "$123,454,324",
      deadline: "10/14/25",
      status: "Active"
    },
    {
      name: "Test",
      manager: "udbhav",
      client: "udbhav",
      progress: 0,
      budget: "$222",
      deadline: "10/20/25",
      status: "Test"
    }

  ];

  const navigate = useNavigate();

  const handleViewProject = (project) => {
    // You could store in context or pass via state
    navigate(`/project-management-owner/${encodeURIComponent(project.name)}`);
  };

  const handleOpenSelections = (project) => {
    // Navigate to selections page for the selected project
    navigate(`/selections/${encodeURIComponent(project.name)}`);
  };
  // Function to open the modal
  const handleAddProject = () => {
    setShowAddModal(true);
  };

  // Function to close the modal
  const handleCloseModal = () => {
    setShowAddModal(false);
  };

  const handleOpenChangeOrder = () => setShowChangeOrderModal(true);
  const handleCloseChangeOrder = () => setShowChangeOrderModal(false);
  const handleOpenViewChangeOrders = () => setShowViewChangeOrdersModal(true);
  const handleCloseViewChangeOrders = () => setShowViewChangeOrdersModal(false);

  // Function to open project overview modal
  const handleOpenProjectOverview = (project) => {
    setSelectedProject(project);
    setShowProjectOverviewModal(true);
  };

  const handleCloseProjectOverview = () => {
    setShowProjectOverviewModal(false);
    setSelectedProject(null);
  };

  return (
    <div className="mb-4">
      {/* Job Statistics */}
      <div
        className="p-3 mb-3"
        style={{
          backgroundColor: '#fff',
          border: '1px solid #e9ecef',
          borderRadius: '8px',
        }}
      >
        <h6 className="fw-bold mb-2">Job Statistics</h6>
        <div className="d-flex justify-content-between mb-1">
          <span>Active Projects</span>
          <span>5</span>
        </div>
        <div className="d-flex justify-content-between mb-1">
          <span>Completed</span>
          <span>0</span>
        </div>
        <div className="d-flex justify-content-between mb-1">
          <span>In Planning</span>
          <span>0</span>
        </div>
        <div className="d-flex justify-content-between">
          <span>Upcoming Deadlines</span>
          <span>1</span>
        </div>
      </div>

      {/* Header: Project Management & Setup */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Project Management & Setup</h5>
        <Button variant="warning" size="sm" className="d-flex align-items-center gap-1" onClick={handleAddProject}>
          <FontAwesomeIcon icon={faPlus} /> Add Project
        </Button>
      </div>

      {/* Render All Projects */}
      {projects.map((project, index) => (
        <div
          key={index}
          className="p-3 mb-3"
          style={{
            border: index === 0 ? '2px dotted #dc3545' : index === 1 ? '2px dotted #0d6efd' : '2px dotted #6c757d',
            borderRadius: '8px',
            backgroundColor: '#fff',
            position: 'relative',
          }}
        >
          {/* Project Name */}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              {/* Clicking the project name opens the modal */}
              <h6
                className="fw-bold text-primary mb-1 cursor-pointer"
                style={{ fontSize: '1.2rem' }}
                onClick={() => handleViewProject(project)}
              >
                {project.name}
              </h6>
              <div className="small text-muted mb-1">
                <strong>Project Manager:</strong> {project.manager}
              </div>
              <div className="small text-muted">
                <strong>Client Name:</strong> {project.client}
              </div>
            </div>
            <Button
              variant={
                project.status === "Active" ? "warning" :
                  project.status === "Test" ? "info" :
                    "secondary"
              }
              size="sm"
              className="fw-bold"
              style={{ fontSize: '0.8rem', padding: '4px 12px' }}
            >
              {project.status}
            </Button>
          </div>

          {/* Progress, Budget, Deadline */}
          <div className="row g-3 mb-3">
            <Col md={6}>
              <div>
                <div className="small fw-medium mb-1">Progress</div>
                <ProgressBar now={project.progress} variant="primary" label={`${project.progress}%`} />
              </div>
            </Col>
            <Col md={3}>
              <div>
                <div className="small fw-medium mb-1">Budget Utilization</div>
                <div className="fw-bold">{project.budget}</div>
                <div className="small text-muted">Utilized/Budget</div>
              </div>
            </Col>
            <Col md={3}>
              <div>
                <div className="small fw-medium mb-1">Deadline</div>
                <div className="fw-bold">{project.deadline}</div>
              </div>
            </Col>
          </div>

          {/* Action Buttons */}
          <div className="d-flex flex-wrap gap-2">
            <Button variant="warning" size="sm" onClick={handleOpenChangeOrder}>
              Add Change Order
            </Button>
            <Button variant="primary" size="sm" className="d-flex align-items-center gap-1" onClick={handleOpenViewChangeOrders}>
              <FontAwesomeIcon icon={faList} /> Change Orders
            </Button>
            <Button variant="warning" size="sm" className="ms-auto">
              Add Selections
            </Button>
            <Button variant="light" size="sm" className="d-flex align-items-center gap-1" onClick={() => handleOpenSelections(project)}>
              <FontAwesomeIcon icon={faFolderOpen} /> Selections
            </Button>
          </div>
        </div>
      ))}

      {/* Modals */}
      <AddProjectModal show={showAddModal} onHide={handleCloseModal} />
      <AddChangeOrderModal
        show={showChangeOrderModal}
        onHide={handleCloseChangeOrder}
      />
      <ChangedOrderModal
        show={showViewChangeOrdersModal}
        onHide={handleCloseViewChangeOrders}
      />
    </div>
  );
};

export default ProjectManagement;