import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Navbar, Nav, Modal, Form, Alert } from 'react-bootstrap';
import { FaExclamationTriangle, FaDollarSign, FaFileAlt, FaUserTie, FaCalendarAlt, FaEdit, FaCommentAlt, FaInfoCircle, FaTimes } from 'react-icons/fa';

const ScheduleDashboard = () => {
    // State for modals
    const [modalState, setModalState] = useState({
        showRequestChange: false,
        showAddComment: false,
        showViewAllInsights: false,
        showInsightDetails: false
    });
    
    // State for selected item
    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedInsight, setSelectedInsight] = useState(null);
    
    // State for forms
    const [changeRequest, setChangeRequest] = useState({
        reason: '',
        preferredDate: '',
        preferredTime: '',
        additionalInfo: ''
    });
    
    const [comment, setComment] = useState('');
    
    // State for filter
    const [filterValue, setFilterValue] = useState('All Projects');
    
    const todos = [
        {
            id: 1,
            title: "Electrical Rough-in - Units 12-14",
            location: "South Shore Estates",
            assignedBy: "Sarah Johnson",
            dueDate: "1/18/2024",
            priority: "HIGH",
            status: "IN PROGRESS"
        },
        {
            id: 2,
            title: "Electrical Rough-in - Units 12-14",
            location: "South Shore Estates",
            assignedBy: "Sarah Johnson",
            dueDate: "1/18/2024",
            priority: "MEDIUM",
            status: "IN PROGRESS"
        },
        {
            id: 3,
            title: "Electrical Rough-in - Units 12-14",
            location: "South Shore Estates",
            assignedBy: "Sarah Johnson",
            dueDate: "1/18/2024",
            priority: "LOW",
            status: "IN PROGRESS"
        }
    ];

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
        },
        {
            id: 2,
            icon: <FaDollarSign className="text-green-500" />,
            type: "Deposits",
            badge: "MEDIUM",
            badgeColor: "#DCFCE7",
            description: "$245k in client deposits expected",
            action: "Process",
        },
        {
            id: 3,
            icon: <FaFileAlt className="text-blue-500" />,
            type: "Documents",
            badge: "NEW",
            badgeColor: "#DBEAFE",
            description: "3 permit applications require review",
            action: "Review",
        },
    ];

    const scheduleData = [
        {
            id: 1,
            title: "Electrical Rough-in - Units 12-14",
            location: "South Shore Estates",
            date: "1/18/2024",
            time: "8:00 AM - 4:00 PM",
            status: "CONFIRMED",
            statusVariant: "success"
        },
        {
            id: 2,
            title: "Electrical Rough-in - Units 12-14",
            location: "South Shore Estates",
            date: "1/18/2024",
            time: "8:00 AM - 4:00 PM",
            status: "PENDING CONFIRMATION",
            statusVariant: "secondary"
        }
    ];

    const aiInsights = [
        {
            type: "Quality Risk",
            level: "HIGH",
            message: "Weather conditions may impact concrete",
            action: "View Details",
            variant: "danger"
        },
        {
            type: "Deposits",
            level: "MEDIUM",
            message: "$24K in client deposits expected",
            action: "Process",
            variant: "warning"
        },
        {
            type: "Documents",
            level: "NEW",
            message: "3 permit applications require",
            action: "Review",
            variant: "info"
        }
    ];

    // Modal handlers
    const openModal = (modalType, item) => {
        setSelectedItem(item);
        setSelectedInsight(item);
        
        setModalState(prev => ({
            ...prev,
            [modalType]: true
        }));
    };

    const closeModal = (modalType) => {
        setModalState(prev => ({
            ...prev,
            [modalType]: false
        }));
        
        // Reset form data when closing modals
        if (modalType === 'showRequestChange') {
            setChangeRequest({
                reason: '',
                preferredDate: '',
                preferredTime: '',
                additionalInfo: ''
            });
        } else if (modalType === 'showAddComment') {
            setComment('');
        }
    };

    const handleFilterChange = (e) => {
        setFilterValue(e.target.value);
        console.log('Filter changed to:', e.target.value);
    };

    const handleSubmitChangeRequest = () => {
        // Handle form submission
        console.log('Change request submitted:', changeRequest);
        alert('Change request submitted successfully!');
        closeModal('showRequestChange');
    };

    const handleSubmitComment = () => {
        // Handle comment submission
        console.log('Comment submitted:', comment);
        alert('Comment added successfully!');
        closeModal('showAddComment');
    };

    const handleInsightAction = (insight) => {
        setSelectedInsight(insight);
        
        if (insight.action === "View Details") {
            closeModal('showViewAllInsights');
            setTimeout(() => openModal('showInsightDetails', insight), 100);
        } else if (insight.action === "Process") {
            alert('Processing deposit request...');
        } else if (insight.action === "Review") {
            alert('Opening document review...');
        }
    };

    return (
        <div className="">
            {/* My Schedule Header */}
            <Card className="mb-4" style={{ backgroundColor: '#FFF8E1', border: 'none' }}>
                <Card.Body className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                        <div className=" text-white rounded-3 p-2 me-3" style={{ backgroundColor: '#ea580c' }}>
                            <FaUserTie />
                        </div>
                        <span className="fw-bold">Subcontractor</span>
                    </div>
                    <select 
                        className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-0 focus:border-gray-300"
                        value={filterValue}
                        onChange={handleFilterChange}
                    >
                        <option>Filter</option>
                        <option>All Projects</option>
                        <option>Active</option>
                        <option>Completed</option>
                    </select>
                </Card.Body>
            </Card>
            <h5 className="mb-4">My Schedule</h5>

            {/* Schedule Cards */}
            {scheduleData.map((item) => (
                <Card key={item.id} className="mb-4 shadow-sm border rounded">
                    <Card.Body>
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <h6 className="mb-1">{item.title}</h6>
                                <small className="text-muted">{item.location}</small>
                            </div>
                            <Badge bg={item.statusVariant} className="px-3 py-1">
                                {item.status}
                            </Badge>
                        </div>

                        {/* Date & Time */}
                        <div className="mb-3">
                            <div className="d-flex align-items-center mb-2">
                                <FaCalendarAlt className="me-2 text-muted" />
                                <span><strong>Date:</strong> {item.date}</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <FaCalendarAlt className="me-2 text-muted" />
                                <span><strong>Time:</strong> {item.time}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="d-flex justify-content-end gap-2">
                            <Button variant="outline-secondary" size="sm" onClick={() => openModal('showRequestChange', item)}>
                                <FaEdit className="me-1" /> Request change
                            </Button>
                            <Button variant="outline-secondary" size="sm" onClick={() => openModal('showAddComment', item)}>
                                <FaCommentAlt className="me-1" /> Add comment
                            </Button>
                        </div>
                    </Card.Body>
                </Card>
            ))}

            {/* AI Insights & Recommendations */}
            <div className="ai-insights-section">
                <div className="ai-insights-header">
                    <div className="ai-insights-title-wrapper">
                        <span className="ai-bulb-icon">💡</span>
                        <h2 className="ai-insights-title">AI Insights & Recommendations</h2>
                    </div>
                    <button className="ai-view-all-btn" onClick={() => openModal('showViewAllInsights')}>View All</button>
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
                                onClick={() => handleInsightAction(insight)}
                            >
                                {insight.action}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Request Change Modal */}
            <Modal show={modalState.showRequestChange} onHide={() => closeModal('showRequestChange')} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Request Schedule Change</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedItem && (
                        <div>
                            <Alert variant="info">
                                <strong>Current Schedule:</strong> {selectedItem.title} at {selectedItem.location} on {selectedItem.date}, {selectedItem.time}
                            </Alert>
                            
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Reason for Change</Form.Label>
                                    <Form.Select 
                                        value={changeRequest.reason}
                                        onChange={(e) => setChangeRequest({...changeRequest, reason: e.target.value})}
                                    >
                                        <option value="">Select a reason</option>
                                        <option value="conflict">Schedule Conflict</option>
                                        <option value="delay">Material Delay</option>
                                        <option value="weather">Weather Conditions</option>
                                        <option value="personal">Personal Reasons</option>
                                        <option value="other">Other</option>
                                    </Form.Select>
                                </Form.Group>
                                
                                <Form.Group className="mb-3">
                                    <Form.Label>Preferred Date</Form.Label>
                                    <Form.Control 
                                        type="date" 
                                        value={changeRequest.preferredDate}
                                        onChange={(e) => setChangeRequest({...changeRequest, preferredDate: e.target.value})}
                                    />
                                </Form.Group>
                                
                                <Form.Group className="mb-3">
                                    <Form.Label>Preferred Time</Form.Label>
                                    <Form.Control 
                                        type="text" 
                                        placeholder="e.g., 9:00 AM - 5:00 PM"
                                        value={changeRequest.preferredTime}
                                        onChange={(e) => setChangeRequest({...changeRequest, preferredTime: e.target.value})}
                                    />
                                </Form.Group>
                                
                                <Form.Group className="mb-3">
                                    <Form.Label>Additional Information</Form.Label>
                                    <Form.Control 
                                        as="textarea" 
                                        rows={3}
                                        placeholder="Any additional details about your request"
                                        value={changeRequest.additionalInfo}
                                        onChange={(e) => setChangeRequest({...changeRequest, additionalInfo: e.target.value})}
                                    />
                                </Form.Group>
                            </Form>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showRequestChange')}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSubmitChangeRequest}>
                        Submit Request
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Add Comment Modal */}
            <Modal show={modalState.showAddComment} onHide={() => closeModal('showAddComment')} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Add Comment</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedItem && (
                        <div>
                            <Alert variant="info">
                                <strong>Schedule Item:</strong> {selectedItem.title} at {selectedItem.location}
                            </Alert>
                            
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Your Comment</Form.Label>
                                    <Form.Control 
                                        as="textarea" 
                                        rows={4}
                                        placeholder="Enter your comment here..."
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                    />
                                </Form.Group>
                            </Form>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showAddComment')}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSubmitComment}>
                        Add Comment
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* View All Insights Modal */}
            <Modal show={modalState.showViewAllInsights} onHide={() => closeModal('showViewAllInsights')} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>All AI Insights & Recommendations</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row>
                        {insightsData.map((insight) => (
                            <Col md={4} key={insight.id} className="mb-3">
                                <Card className="h-100">
                                    <Card.Header className="d-flex justify-content-between align-items-center" 
                                        style={{ backgroundColor: insight.badgeColor }}>
                                        <div className="d-flex align-items-center">
                                            <span className="me-2">{insight.icon}</span>
                                            <span>{insight.type}</span>
                                        </div>
                                        <Badge bg="light" text="dark">{insight.badge}</Badge>
                                    </Card.Header>
                                    <Card.Body>
                                        <p>{insight.description}</p>
                                        <Button 
                                            variant="outline-primary" 
                                            className="w-100"
                                            onClick={() => handleInsightAction(insight)}
                                        >
                                            {insight.action}
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showViewAllInsights')}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Insight Details Modal */}
            <Modal show={modalState.showInsightDetails} onHide={() => closeModal('showInsightDetails')} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>Insight Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedInsight && (
                        <div>
                            <div className="d-flex align-items-center mb-3">
                                {selectedInsight.icon}
                                <h5 className="ms-2">{selectedInsight.type}</h5>
                                <Badge 
                                    className="ms-auto" 
                                    style={{ backgroundColor: selectedInsight.badgeColor }}
                                >
                                    {selectedInsight.badge}
                                </Badge>
                            </div>
                            
                            <p className="mb-3">{selectedInsight.description}</p>
                            
                            <Alert variant="warning">
                                <Alert.Heading>Recommended Actions</Alert.Heading>
                                <ul>
                                    <li>Monitor weather conditions for the next 48 hours</li>
                                    <li>Prepare contingency plans for concrete work</li>
                                    <li>Notify project manager about potential delays</li>
                                    <li>Review waterproofing measures</li>
                                </ul>
                            </Alert>
                            
                            <div className="mt-4">
                                <h6>Related Information</h6>
                                <p>Weather forecast for the next 5 days indicates heavy rainfall which may impact concrete curing at the following locations:</p>
                                <ul>
                                    <li>South Shore Estates - Building A</li>
                                    <li>Green Valley Apartments - Block C</li>
                                    <li>Sunset Villas - Units 12-14</li>
                                </ul>
                            </div>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showInsightDetails')}>
                        Close
                    </Button>
                    <Button variant="primary">
                        Create Action Plan
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default ScheduleDashboard;