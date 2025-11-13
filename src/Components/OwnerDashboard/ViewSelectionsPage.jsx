// src/Components/OwnerDashboard/ViewSelectionsPage.jsx

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Button, Card, Badge, Tabs, Tab } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faEye } from '@fortawesome/free-solid-svg-icons';

const ViewSelectionsPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get project name and selections from location state
    const projectName = location.state?.projectName || '';
    const selections = location.state?.existingSelections || {};
    
    // State for active tab
    const [activeTab, setActiveTab] = useState(
        Object.keys(selections).length > 0 ? Object.keys(selections)[0] : 'Finishing Materials'
    );

    // Function to go back to project management
    const handleBack = () => {
        navigate('/project-management-owner');
    };

    // Function to view image in new tab
    const viewImage = (url) => {
        window.open(url, '_blank');
    };

    return (
        <div className="p-4 bg-white" style={{ minHeight: '100vh' }}>
            {/* Header with Back Button */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <Button variant="light" className="d-flex align-items-center gap-2" onClick={handleBack}>
                    <FontAwesomeIcon icon={faArrowLeft} /> Back to Projects
                </Button>
                <h5 className="fw-bold mb-0">{projectName} - Selections</h5>
                <div></div> {/* Empty div for flex alignment */}
            </div>

            {Object.keys(selections).length > 0 ? (
                <div className="bg-white p-4 rounded shadow-sm">
                    <Tabs
                        activeKey={activeTab}
                        onSelect={(k) => setActiveTab(k)}
                        className="mb-4"
                    >
                        {Object.keys(selections).map(section => (
                            <Tab eventKey={section} title={section} key={section}>
                                <h6 className="text-center fw-bold mb-4">{section.toUpperCase()}</h6>
                                
                                {/* Material List - Read Only View */}
                                <div className="mb-4">
                                    {selections[section].items.map((item, index) => (
                                        <Row key={index} className="align-items-center mb-3 g-3">
                                            <Col md={3}>
                                                <span className="fw-medium">{item.label}</span>
                                            </Col>
                                            <Col md={4}>
                                                <div className="p-2 bg-light rounded">
                                                    {item.materials || <span className="text-muted">No materials specified</span>}
                                                </div>
                                            </Col>
                                            <Col md={4}>
                                                <div className="p-2 bg-light rounded">
                                                    {item.supplier || <span className="text-muted">No supplier specified</span>}
                                                </div>
                                            </Col>
                                        </Row>
                                    ))}
                                </div>

                                {/* Notes and Images - Read Only View */}
                                <Row className="g-4">
                                    <Col md={6}>
                                        <h6 className="fw-bold mb-3">Additional Finishings Notes</h6>
                                        <div className="p-3 bg-light rounded" style={{ minHeight: '100px' }}>
                                            {selections[section].notes || <span className="text-muted">No notes provided</span>}
                                        </div>
                                    </Col>

                                    <Col md={6}>
                                        <h6 className="fw-bold mb-3">Attached Images</h6>
                                        {selections[section].images && selections[section].images.length > 0 ? (
                                            <div className="border rounded p-3">
                                                <div className="d-flex flex-wrap gap-3">
                                                    {selections[section].images.map((image) => (
                                                        <div key={image.id} className="d-flex flex-column align-items-center">
                                                            <div className="position-relative mb-2" style={{ width: '150px', height: '150px', overflow: 'hidden', borderRadius: '8px' }}>
                                                                <img
                                                                    src={image.url}
                                                                    alt={image.name}
                                                                    className="img-fluid w-100 h-100 object-fit-cover"
                                                                />
                                                            </div>
                                                            <Button
                                                                variant="primary"
                                                                size="sm"
                                                                onClick={() => viewImage(image.url)}
                                                            >
                                                                <FontAwesomeIcon icon={faEye} /> View
                                                            </Button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="border rounded p-3 text-center text-muted" style={{ minHeight: '100px' }}>
                                                No images attached
                                            </div>
                                        )}
                                    </Col>
                                </Row>
                            </Tab>
                        ))}
                    </Tabs>
                </div>
            ) : (
                <div className="text-center p-5 bg-light rounded">
                    <h5 className="mb-3">No Selections Found</h5>
                    <p className="text-muted mb-4">This project doesn't have any selections yet.</p>
                    <Button 
                        variant="warning" 
                        onClick={() => navigate(`/selections/${encodeURIComponent(projectName)}`, {
                            state: { 
                                projectName: projectName,
                                existingSelections: selections
                            }
                        })}
                    >
                        Add Selections
                    </Button>
                </div>
            )}
        </div>
    );
};

export default ViewSelectionsPage;