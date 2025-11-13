import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, ProgressBar, Badge, Dropdown, Navbar, Nav, Modal, Form, Tabs, Tab } from 'react-bootstrap';
import { FaExclamationTriangle, FaDollarSign, FaFileAlt, FaUserTie, FaUser, FaPhone, FaEnvelope, FaClipboardList, FaCamera, FaPaperPlane, FaTimes } from 'react-icons/fa';
import { MdBorderColor } from 'react-icons/md';

const JobDashboard = () => {
    // State for modals
    const [modalState, setModalState] = useState({
        showDailyLog: false,
        showUploadPhotos: false,
        showSendMessage: false,
        showViewDetails: false,
        showProcess: false,
        showReview: false,
        showAllInsights: false
    });
    
    // State for selected item
    const [selectedInsight, setSelectedInsight] = useState(null);
    
    // State for uploaded photos
    const [uploadedPhotos, setUploadedPhotos] = useState([]);
    
    // State for filter
    const [filterValue, setFilterValue] = useState('All Projects');
    
    // Form states
    const [dailyLog, setDailyLog] = useState({
        date: '',
        workCompleted: '',
        materialsUsed: '',
        issues: '',
        nextDayPlan: ''
    });
    
    const [message, setMessage] = useState({
        recipient: 'project_manager',
        subject: '',
        content: '',
        priority: 'normal'
    });

    const [depositNotes, setDepositNotes] = useState('');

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

    const jobData = {
        title: "South Shore Estates - Phase 2",
        address: "123 Lakefront Dr, Chestermere",
        contact: {
            name: "Sarah Johnson",
            phone: "(403) 555-0123",
            email: "sarah@sunview.com"
        },
        progress: 65,
        access: "Access Granted"
    };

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
        if (modalType === 'showDailyLog') {
            setDailyLog({
                date: '',
                workCompleted: '',
                materialsUsed: '',
                issues: '',
                nextDayPlan: ''
            });
        } else if (modalType === 'showSendMessage') {
            setMessage({
                recipient: 'project_manager',
                subject: '',
                content: '',
                priority: 'normal'
            });
        } else if (modalType === 'showProcess') {
            setDepositNotes('');
        }
    };

    const handleSubmitDailyLog = () => {
        // Handle form submission
        console.log('Daily log submitted:', dailyLog);
        alert('Daily log submitted successfully!');
        closeModal('showDailyLog');
    };

    const handleUploadPhotos = () => {
        // Handle photo upload
        console.log('Photos uploaded:', uploadedPhotos);
        alert('Photos uploaded successfully!');
        setUploadedPhotos([]);
        closeModal('showUploadPhotos');
    };

    const handleSubmitMessage = () => {
        // Handle form submission
        console.log('Message sent:', message);
        alert('Message sent successfully!');
        closeModal('showSendMessage');
    };

    const handleCreateActionPlan = () => {
        // Handle action plan creation
        console.log('Action plan created for:', selectedInsight);
        alert('Action plan created successfully!');
        closeModal('showViewDetails');
    };

    const handleProcessDeposits = () => {
        // Handle deposit processing
        console.log('Deposits processed:', selectedInsight, 'Notes:', depositNotes);
        alert('Deposits processed successfully!');
        closeModal('showProcess');
    };

    const handleCompleteReview = () => {
        // Handle document review completion
        console.log('Document review completed for:', selectedInsight);
        alert('Document review completed successfully!');
        closeModal('showReview');
    };

    const handleViewDocument = (documentName) => {
        // Handle document viewing
        console.log('Viewing document:', documentName);
        alert(`Viewing document: ${documentName}`);
    };

    const handleApprovePermit = (permitName) => {
        // Handle permit approval
        console.log('Permit approved:', permitName);
        alert(`Permit approved: ${permitName}`);
    };

    const handleInsightAction = (insight) => {
        setSelectedInsight(insight);
        
        if (insight.action === "View Details") {
            closeModal('showAllInsights');
            setTimeout(() => openModal('showViewDetails', insight), 100);
        } else if (insight.action === "Process") {
            closeModal('showAllInsights');
            setTimeout(() => openModal('showProcess', insight), 100);
        } else if (insight.action === "Review") {
            closeModal('showAllInsights');
            setTimeout(() => openModal('showReview', insight), 100);
        }
    };

    const handleFilterChange = (e) => {
        setFilterValue(e.target.value);
        console.log('Filter changed to:', e.target.value);
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        setUploadedPhotos(files);
        console.log('Files selected:', files);
    };

    return (
        <div className="">
            {/* Subcontractor Header */}
            <Card className="mb-4" style={{ backgroundColor: '#FFF8E1', border: 'none' }}>
                <Card.Body className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                        <div className="text-white rounded-3 p-1 me-2" style={{ backgroundColor: '#ea580c' }}>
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

            {/* Job Information & Access */}
            <h5 className="mb-3">Job Information & Access</h5>

            {[1, 2].map((_, idx) => (
                <Card key={idx} className="mb-4 shadow-sm">
                    <Card.Body>
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <h6 className="mb-1">{jobData.title}</h6>
                                <small className="text-muted">{jobData.address}</small>
                            </div>
                            <Badge
                                style={{ borderColor: "#9810fa" }}
                                className="px-3 py-1 rounded-4 border"
                            >
                                {jobData.access}
                            </Badge>
                        </div>

                        {/* Contact Info */}
                        <div className="mb-3">
                            <div className="d-flex align-items-center mb-2">
                                <FaUser className="me-2 text-muted" />
                                <span>{jobData.contact.name}</span>
                            </div>
                            <div className="d-flex align-items-center mb-2">
                                <FaPhone className="me-2 text-muted" />
                                <span>{jobData.contact.phone}</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <FaEnvelope className="me-2 text-muted" />
                                <span>{jobData.contact.email}</span>
                            </div>
                        </div>

                        {/* Progress */}
                        <div className="mb-3">
                            <div className="d-flex justify-content-between mb-1">
                                <span className="small">Progress</span>
                                <span className="small fw-bold">{jobData.progress}%</span>
                            </div>
                            <div
                                className="progress mb-2"
                                style={{
                                    backgroundColor: "#9810fa",
                                    height: "10px",
                                    borderRadius: "8px",
                                    overflow: "hidden"
                                }}
                            >
                                <div
                                    className="progress-bar"
                                    role="progressbar"
                                    style={{
                                        width: `${jobData.progress}%`,
                                        backgroundColor: "orange"
                                    }}
                                />
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="d-flex justify-content-between align-items-center">
                            <strong>Quick Actions</strong>
                            <div>
                                <Button variant="outline-dark" size="sm" className="me-2" onClick={() => openModal('showDailyLog')}>
                                    <FaClipboardList className="me-1" /> Create daily log
                                </Button>
                                <Button variant="outline-dark" size="sm" className="me-2" onClick={() => openModal('showUploadPhotos')}>
                                    <FaCamera className="me-1" /> Upload Photos
                                </Button>
                                <Button
                                    size="sm"
                                    style={{
                                        borderColor: "#9810fa",
                                        color: "#9810fa",
                                        backgroundColor: "transparent",
                                    }}
                                    onClick={() => openModal('showSendMessage')}
                                >
                                    <FaPaperPlane className="me-1" /> Send message
                                </Button>
                            </div>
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
                    <button className="ai-view-all-btn" onClick={() => openModal('showAllInsights')}>View All</button>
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
                                onClick={() => {
                                    if (insight.action === "View Details") {
                                        openModal('showViewDetails', insight);
                                    } else if (insight.action === "Process") {
                                        openModal('showProcess', insight);
                                    } else if (insight.action === "Review") {
                                        openModal('showReview', insight);
                                    }
                                }}
                            >
                                {insight.action}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Create Daily Log Modal */}
            <Modal show={modalState.showDailyLog} onHide={() => closeModal('showDailyLog')} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Create Daily Log</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Date</Form.Label>
                            <Form.Control 
                                type="date" 
                                value={dailyLog.date}
                                onChange={(e) => setDailyLog({...dailyLog, date: e.target.value})}
                            />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Work Completed Today</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={3}
                                placeholder="Describe the work completed today"
                                value={dailyLog.workCompleted}
                                onChange={(e) => setDailyLog({...dailyLog, workCompleted: e.target.value})}
                            />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Materials Used</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={2}
                                placeholder="List materials used today"
                                value={dailyLog.materialsUsed}
                                onChange={(e) => setDailyLog({...dailyLog, materialsUsed: e.target.value})}
                            />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Issues or Delays</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={2}
                                placeholder="Any issues or delays encountered"
                                value={dailyLog.issues}
                                onChange={(e) => setDailyLog({...dailyLog, issues: e.target.value})}
                            />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Plan for Tomorrow</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={2}
                                placeholder="What's planned for tomorrow"
                                value={dailyLog.nextDayPlan}
                                onChange={(e) => setDailyLog({...dailyLog, nextDayPlan: e.target.value})}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showDailyLog')}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSubmitDailyLog}>
                        Submit Log
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Upload Photos Modal */}
            <Modal show={modalState.showUploadPhotos} onHide={() => closeModal('showUploadPhotos')} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Upload Photos</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Photo Category</Form.Label>
                            <Form.Select>
                                <option>Progress Photos</option>
                                <option>Issue Documentation</option>
                                <option>Materials Delivery</option>
                                <option>Safety Inspection</option>
                                <option>Completed Work</option>
                            </Form.Select>
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={3}
                                placeholder="Describe what these photos show"
                            />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Upload Photos</Form.Label>
                            <Form.Control 
                                type="file" 
                                multiple 
                                onChange={handleFileSelect}
                            />
                            <Form.Text className="text-muted">
                                You can select multiple photos at once. Maximum file size: 10MB per photo.
                            </Form.Text>
                        </Form.Group>
                        
                        <div className="border rounded p-3 mb-3 bg-light">
                            <p className="mb-0 text-center">Drag and drop photos here or click to browse</p>
                        </div>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showUploadPhotos')}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleUploadPhotos}>
                        Upload Photos
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Send Message Modal */}
            <Modal show={modalState.showSendMessage} onHide={() => closeModal('showSendMessage')} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Send Message</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Recipient</Form.Label>
                            <Form.Select 
                                value={message.recipient}
                                onChange={(e) => setMessage({...message, recipient: e.target.value})}
                            >
                                <option value="project_manager">Project Manager (Sarah Johnson)</option>
                                <option value="site_supervisor">Site Supervisor</option>
                                <option value="client">Client</option>
                                <option value="all_stakeholders">All Stakeholders</option>
                            </Form.Select>
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Priority</Form.Label>
                            <Form.Select 
                                value={message.priority}
                                onChange={(e) => setMessage({...message, priority: e.target.value})}
                            >
                                <option value="normal">Normal</option>
                                <option value="high">High</option>
                                <option value="urgent">Urgent</option>
                            </Form.Select>
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Subject</Form.Label>
                            <Form.Control 
                                type="text" 
                                placeholder="Message subject"
                                value={message.subject}
                                onChange={(e) => setMessage({...message, subject: e.target.value})}
                            />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Message</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={4}
                                placeholder="Type your message here"
                                value={message.content}
                                onChange={(e) => setMessage({...message, content: e.target.value})}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showSendMessage')}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSubmitMessage}>
                        Send Message
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* View Details Modal */}
            <Modal show={modalState.showViewDetails} onHide={() => closeModal('showViewDetails')} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>Quality Risk Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedInsight && (
                        <div>
                            <div className="d-flex align-items-center mb-3">
                                <FaExclamationTriangle className="text-danger me-2 fs-4" />
                                <Badge bg="danger" className="fs-6">HIGH PRIORITY</Badge>
                            </div>
                            
                            <h5 className="mb-3">Weather conditions may impact concrete</h5>
                            
                            <Tabs defaultActiveKey="overview" id="risk-details-tabs">
                                <Tab eventKey="overview" title="Overview">
                                    <div className="mt-3">
                                        <p>Weather forecast for the next 5 days indicates heavy rainfall which may impact concrete curing at the following locations:</p>
                                        <ul>
                                            <li>South Shore Estates - Building A</li>
                                            <li>Green Valley Apartments - Block C</li>
                                            <li>Sunset Villas - Units 12-14</li>
                                        </ul>
                                        
                                        <h6 className="mt-4">Recommended Actions:</h6>
                                        <ul>
                                            <li>Postpone concrete pouring by 3-4 days</li>
                                            <li>Ensure proper waterproofing measures are in place</li>
                                            <li>Prepare indoor work alternatives for affected teams</li>
                                        </ul>
                                    </div>
                                </Tab>
                                <Tab eventKey="impact" title="Impact Analysis">
                                    <div className="mt-3">
                                        <h6>Project Impact</h6>
                                        <table className="table table-striped table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>Project</th>
                                                    <th>Current Status</th>
                                                    <th>Potential Delay</th>
                                                    <th>Cost Impact</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>South Shore Estates</td>
                                                    <td>Foundation in progress</td>
                                                    <td>3-4 days</td>
                                                    <td>$2,500</td>
                                                </tr>
                                                <tr>
                                                    <td>Green Valley Apartments</td>
                                                    <td>Slab scheduled</td>
                                                    <td>2-3 days</td>
                                                    <td>$1,800</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Tab>
                                <Tab eventKey="weather" title="Weather Forecast">
                                    <div className="mt-3">
                                        <h6>5-Day Weather Forecast</h6>
                                        <div className="d-flex justify-content-between">
                                            <Card className="text-center p-3">
                                                <p className="fw-bold">Monday</p>
                                                <p>🌧️</p>
                                                <p>18°C</p>
                                                <p>85% rain</p>
                                            </Card>
                                            <Card className="text-center p-3">
                                                <p className="fw-bold">Tuesday</p>
                                                <p>🌧️</p>
                                                <p>16°C</p>
                                                <p>90% rain</p>
                                            </Card>
                                            <Card className="text-center p-3">
                                                <p className="fw-bold">Wednesday</p>
                                                <p>⛅</p>
                                                <p>19°C</p>
                                                <p>60% rain</p>
                                            </Card>
                                            <Card className="text-center p-3">
                                                <p className="fw-bold">Thursday</p>
                                                <p>☀️</p>
                                                <p>22°C</p>
                                                <p>20% rain</p>
                                            </Card>
                                            <Card className="text-center p-3">
                                                <p className="fw-bold">Friday</p>
                                                <p>☀️</p>
                                                <p>24°C</p>
                                                <p>10% rain</p>
                                            </Card>
                                        </div>
                                    </div>
                                </Tab>
                            </Tabs>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showViewDetails')}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleCreateActionPlan}>
                        Create Action Plan
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Process Deposit Modal */}
            <Modal show={modalState.showProcess} onHide={() => closeModal('showProcess')} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Process Client Deposits</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedInsight && (
                        <div>
                            <div className="d-flex align-items-center mb-3">
                                <FaDollarSign className="text-success me-2 fs-4" />
                                <Badge bg="success" className="fs-6">MEDIUM PRIORITY</Badge>
                            </div>
                            
                            <h5 className="mb-3">$245k in client deposits expected</h5>
                            
                            <p>The following client deposits are ready to be processed:</p>
                            
                            <table className="table table-striped table-bordered">
                                <thead>
                                    <tr>
                                        <th>Client</th>
                                        <th>Project</th>
                                        <th>Amount</th>
                                        <th>Due Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Chen Family</td>
                                        <td>South Shore Estates</td>
                                        <td>$125,000</td>
                                        <td>Jan 20, 2024</td>
                                    </tr>
                                    <tr>
                                        <td>Henderson Group</td>
                                        <td>Sunset Villas</td>
                                        <td>$80,000</td>
                                        <td>Jan 22, 2024</td>
                                    </tr>
                                    <tr>
                                        <td>UrbanBuild Co.</td>
                                        <td>Green Valley Apartments</td>
                                        <td>$40,000</td>
                                        <td>Jan 25, 2024</td>
                                    </tr>
                                </tbody>
                            </table>
                            
                            <Form.Group className="mt-3">
                                <Form.Label>Processing Notes</Form.Label>
                                <Form.Control 
                                    as="textarea" 
                                    rows={3} 
                                    placeholder="Add any notes about this deposit processing"
                                    value={depositNotes}
                                    onChange={(e) => setDepositNotes(e.target.value)}
                                />
                            </Form.Group>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showProcess')}>
                        Cancel
                    </Button>
                    <Button variant="success" onClick={handleProcessDeposits}>
                        Process Deposits
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Review Documents Modal */}
            <Modal show={modalState.showReview} onHide={() => closeModal('showReview')} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Review Permit Applications</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedInsight && (
                        <div>
                            <div className="d-flex align-items-center mb-3">
                                <FaFileAlt className="text-primary me-2 fs-4" />
                                <Badge bg="primary" className="fs-6">NEW</Badge>
                            </div>
                            
                            <h5 className="mb-3">3 permit applications require review</h5>
                            
                            <Tabs defaultActiveKey="pending" id="permit-tabs">
                                <Tab eventKey="pending" title="Pending Review">
                                    <div className="mt-3">
                                        {[
                                            { name: "Electrical Permit - South Shore", status: "Submitted", date: "Jan 15, 2024" },
                                            { name: "Plumbing Permit - Green Valley", status: "Under Review", date: "Jan 17, 2024" },
                                            { name: "Building Permit - Sunset Villas", status: "Submitted", date: "Jan 18, 2024" }
                                        ].map((permit, index) => (
                                            <Card key={index} className="mb-3">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <div>
                                                            <h6>{permit.name}</h6>
                                                            <small className="text-muted">Submitted: {permit.date}</small>
                                                        </div>
                                                        <Badge bg="secondary">{permit.status}</Badge>
                                                    </div>
                                                    <div className="mt-2">
                                                        <Button 
                                                            variant="outline-primary" 
                                                            size="sm" 
                                                            className="me-2"
                                                            onClick={() => handleViewDocument(permit.name)}
                                                        >
                                                            View Document
                                                        </Button>
                                                        <Button 
                                                            variant="outline-success" 
                                                            size="sm"
                                                            onClick={() => handleApprovePermit(permit.name)}
                                                        >
                                                            Approve
                                                        </Button>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        ))}
                                    </div>
                                </Tab>
                                <Tab eventKey="approved" title="Recently Approved">
                                    <div className="mt-3">
                                        {[
                                            { name: "HVAC Permit - Riverside Complex", date: "Jan 10, 2024" },
                                            { name: "Fire Safety - Lakeside Towers", date: "Jan 8, 2024" }
                                        ].map((permit, index) => (
                                            <Card key={index} className="mb-3">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <div>
                                                            <h6>{permit.name}</h6>
                                                            <small className="text-muted">Approved: {permit.date}</small>
                                                        </div>
                                                        <Badge bg="success">Approved</Badge>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        ))}
                                    </div>
                                </Tab>
                            </Tabs>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showReview')}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleCompleteReview}>
                        Complete Review
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* All Insights Modal */}
            <Modal show={modalState.showAllInsights} onHide={() => closeModal('showAllInsights')} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>All AI Insights & Recommendations</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Tabs defaultActiveKey="all" id="all-insights-tabs">
                        <Tab eventKey="all" title="All Insights">
                            <div className="mt-3">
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
                            </div>
                        </Tab>
                        <Tab eventKey="history" title="Insight History">
                            <div className="mt-3">
                                <p>Previously addressed insights:</p>
                                {[
                                    { type: "Safety Alert", description: "Safety equipment inspection due", date: "Jan 10, 2024", status: "Resolved" },
                                    { type: "Budget Alert", description: "Project approaching budget limit", date: "Jan 5, 2024", status: "Resolved" },
                                    { type: "Schedule Risk", description: "Potential delay in material delivery", date: "Dec 28, 2023", status: "Resolved" }
                                ].map((item, index) => (
                                    <Card key={index} className="mb-3">
                                        <Card.Body>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <h6>{item.type}</h6>
                                                    <p className="mb-0">{item.description}</p>
                                                    <small className="text-muted">Date: {item.date}</small>
                                                </div>
                                                <Badge bg="success">{item.status}</Badge>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                ))}
                            </div>
                        </Tab>
                    </Tabs>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => closeModal('showAllInsights')}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default JobDashboard;