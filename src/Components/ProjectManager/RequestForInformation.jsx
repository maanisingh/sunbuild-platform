import React, { useState } from 'react';
// सुनिश्चित करें कि आपने अपने प्रोजेक्ट में Bootstrap और Bootstrap Icons को जोड़ा है।
// import 'bootstrap/dist/css/bootstrap.min.css'; 
import { Modal, Form, Button } from 'react-bootstrap';
import { MdOutlineArrowForward } from 'react-icons/md';

const RequestForInformationBootstrap = () => {
    // State for modals
    const [showProjectDropdown, setShowProjectDropdown] = useState(false);
    const [showSubmitRFI, setShowSubmitRFI] = useState(false);
    const [showRespondModal, setShowRespondModal] = useState(false);
    const [showOptionsModal, setShowOptionsModal] = useState(false);
    const [showViewAllModal, setShowViewAllModal] = useState(false);
    const [showViewDetailsModal, setShowViewDetailsModal] = useState(false);
    const [showProcessModal, setShowProcessModal] = useState(false);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [selectedRFI, setSelectedRFI] = useState(null);
    const [selectedInsight, setSelectedInsight] = useState(null);
    
    // Form states
    const [rfiForm, setRfiForm] = useState({
        title: '',
        project: '',
        description: '',
        priority: 'Medium'
    });
    
    const [responseForm, setResponseForm] = useState({
        response: ''
    });

    // यहाँ डेटा को एक array में रखना बेहतर है
    const dashboardData = [
        { text: "Active To-Dos", number: 23, iconClass: "bi-list-task", bgColor: "bg-primary-subtle", textColor: "text-primary" },
        { text: "Pending RFIs", number: 8, iconClass: "bi-file-earmark-text", bgColor: "bg-warning-subtle", textColor: "text-warning" },
        { text: "Today's Task", number: 12, iconClass: "bi-calendar-check", bgColor: "bg-success-subtle", textColor: "text-success" },
        { text: "Completed", number: 45, iconClass: "bi-check-circle", bgColor: "bg-info-subtle", textColor: "text-info" },
        // Custom style for purple (Milestones)
        { text: "Milestones", number: 5, iconClass: "bi-flag", bgColor: "bg-light" , iconColorStyle: { backgroundColor: '#f0e6ff', color: '#8000ff' } },
        // Custom style for light purple/teal (Team Members)
        { text: "Team Members", number: 15, iconClass: "bi-people", bgColor: "bg-light", iconColorStyle: { backgroundColor: '#fbe6ff', color: '#b347ff' } }, 
    ];

    // RFI कार्ड 1 का डेटा
    const rfiItem1 = {
        title: "Kitchen Island Electrical Requirements",
        project: "South Shore Estates - Unit 15",
        submittedBy: "Electrical Contractor",
        description: "Need clarification on electrical requirements for kitchen island outlets and lighting.",
        submittedDate: "10/01/2024",
        responses: 0,
        priority: "Medium",
        status: "Pending Response"
    };

    // RFI कार्ड 2 का डेटा
    const rfiItem2 = {
        title: "Stair Railing Height Specification",
        project: "Lakefront Custom",
        submittedBy: "Finishing Contractor",
        description: "Discrepancy between architectural drawings and building code requirements for railing height.",
        submittedDate: "08/01/2024",
        responses: 2,
        priority: "High",
        status: "In Review"
    };

    // RFI कार्ड 1 के लिए कस्टम स्टाइल
    const mediumPriorityStyle = {
        backgroundColor: '#ffc107', 
        color: '#343a40',
        fontWeight: 'bold'
    };
    const pendingResponseStyle = {
        backgroundColor: '#ffe8c2', 
        color: '#ffc107',
        border: '1px solid #ffc107',
        fontWeight: 'bold'
    };

    // RFI कार्ड 2 के लिए कस्टम स्टाइल
    const highPriorityStyle = {
        backgroundColor: '#ffc107', 
        color: '#343a40',
        fontWeight: 'bold'
    };
    const inReviewStyle = {
        backgroundColor: '#e6f7ff', 
        color: '#007bff', 
        border: '1px solid #007bff',
        fontWeight: 'bold'
    };

    // AI Insights के लिए कस्टम स्टाइल
    const qualityRiskHighBadge = {
        backgroundColor: '#f8d7da', 
        color: '#dc3545', 
        fontWeight: 'bold'
    };
    const depositsMediumBadge = {
        backgroundColor: '#d1e7dd', 
        color: '#28a745', 
        fontWeight: 'bold'
    };
    const documentsNewBadge = {
        backgroundColor: '#e0f7fa', 
        color: '#00bcd4', 
        fontWeight: 'bold'
    };

    // --- फंक्शनैलिटी (Functionality) ---

    const handleCardClick = (text, number) => {
        console.log(`डैशबोर्ड कार्ड क्लिक किया गया: ${text}, संख्या: ${number}`);
        // यहाँ आप किसी विशिष्ट डैशबोर्ड पेज पर नेविगेट करने के लिए logic जोड़ सकते हैं
    };

    const handleSubmitRFI = () => {
        setShowSubmitRFI(true);
    };

    const handleRFIAction = (action, title) => {
        if (action === 'Respond') {
            setSelectedRFI(title);
            setShowRespondModal(true);
        } else if (action === 'Options') {
            setSelectedRFI(title);
            setShowOptionsModal(true);
        }
    };

    const handleInsightAction = (action, text) => {
        setSelectedInsight(text);
        
        if (action === 'View All') {
            setShowViewAllModal(true);
        } else if (action === 'View Details') {
            setShowViewDetailsModal(true);
        } else if (action === 'Process') {
            setShowProcessModal(true);
        } else if (action === 'Review') {
            setShowReviewModal(true);
        }
    };
    
    // Form handlers
    const handleRfiFormChange = (e) => {
        const { name, value } = e.target;
        setRfiForm(prev => ({ ...prev, [name]: value }));
    };
    
    const handleResponseFormChange = (e) => {
        const { name, value } = e.target;
        setResponseForm(prev => ({ ...prev, [name]: value }));
    };
    
    const handleRfiSubmit = (e) => {
        e.preventDefault();
        console.log('RFI submitted:', rfiForm);
        setShowSubmitRFI(false);
        // Reset form
        setRfiForm({
            title: '',
            project: '',
            description: '',
            priority: 'Medium'
        });
    };
    
    const handleResponseSubmit = (e) => {
        e.preventDefault();
        console.log('Response submitted:', responseForm);
        setShowRespondModal(false);
        // Reset form
        setResponseForm({ response: '' });
    };
    
    // एक फ़ंक्शन जो RFI कार्ड रेंडर करता है
    const renderRfiCard = (item, priorityStyle, statusStyle) => (
        <div className="card border p-4 rounded-4 mb-3" style={{ backgroundColor: '#ffffff' }}>
            
            {/* Title and Status Badges */}
            <div className="d-flex justify-content-between align-items-start mb-2">
                <h5 className="fw-bold mb-0">{item.title}</h5>
                <div className="d-flex gap-2">
                    <span className="badge text-uppercase p-2 rounded-2" style={priorityStyle}>
                        {item.priority}
                    </span>
                    <span className="badge text-uppercase p-2 rounded-2" style={statusStyle}>
                        {item.status}
                    </span>
                </div>
            </div>

            {/* Details */}
            <p className="text-muted small mb-1">{item.project}</p>
            <p className="text-muted small mb-3">Submitted by: **{item.submittedBy}**</p>
            
            {/* Description */}
            <p className="fw-semibold mb-4">{item.description}</p>

            {/* Footer - Date, Responses, Actions */}
            <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                <span className="text-muted small">
                    Submitted: {item.submittedDate} &middot; **{item.responses} responses**
                </span>
                <div className="d-flex gap-2">
                    {/* Respond Button */}
                    <button 
                        className="btn btn-outline-dark d-flex align-items-center py-1 px-3 rounded-2"
                        onClick={() => handleRFIAction('Respond', item.title)}
                    >
                        <i className="bi bi-chat-dots me-2"></i>
                        Respond
                    </button>
                    {/* Options Button */}
                    <button 
                        className="btn btn-outline-dark py-1 px-2 rounded-2"
                        onClick={() => handleRFIAction('Options', item.title)}
                    >
                        <i className="bi bi-three-dots"></i>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="container-fluid py-4">
            {/* --- 1. Header (from Selection component) --- */}
            <div style={{
                backgroundColor: '#FFF8E1',
                padding: '10px 15px',
                borderRadius: '6px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                        backgroundColor: '#9C27B0',
                        width: '24px',
                        height: '24px',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '14px'
                    }}>
                        P
                    </div>
                    <span style={{ fontWeight: '500', fontSize: '14px' }}>Project Management</span>
                </div>
                <div style={{
                    backgroundColor: '#F5F5F5',
                    width: '24px',
                    height: '24px',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                }}
                onClick={() => setShowProjectDropdown(!showProjectDropdown)}
                >
                    <MdOutlineArrowForward style={{ fontSize: '16px', color: '#757575' }} />
                </div>
            </div>

            {/* Project Menu Dropdown */}
            {showProjectDropdown && (
                <div style={{
                    position: 'absolute',
                    right: '20px',
                    top: '70px',
                    backgroundColor: 'white',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    borderRadius: '6px',
                    padding: '10px',
                    zIndex: 1000,
                    width: '200px'
                }}>
                    <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Dashboard</div>
                    <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Projects</div>
                    <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Tasks</div>
                    <div style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>Reports</div>
                    <div style={{ padding: '8px 12px', cursor: 'pointer' }}>Settings</div>
                </div>
            )}

            {/* --- 2. Dashboard Cards --- */}
            <div className="row g-3 mb-5">
                {dashboardData.map((item, index) => (
                    <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6" key={index}>
                        <div 
                            className="card shadow-sm border-0 p-3 h-100 d-flex flex-column align-items-center text-center hover-scale"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleCardClick(item.text, item.number)}
                        >
                            {/* Card Icon (unchanged) */}
                            <div 
                                className={`p-3 mb-3 rounded-circle d-flex align-items-center justify-content-center`} 
                                style={{ 
                                    width: '55px', 
                                    height: '55px', 
                                    ...(item.iconColorStyle || {}), 
                                    backgroundColor: item.iconColorStyle ? item.iconColorStyle.backgroundColor : item.bgColor
                                }}
                            >
                                <i className={`bi fs-4 ${item.iconClass}`} 
                                   style={{ color: item.iconColorStyle ? item.iconColorStyle.color : ''}}
                                ></i>
                            </div>
                            
                            {/* Card Text */}
                            <p className="card-text text-muted mb-1 small">{item.text}</p>
                            
                            {/* Card Number */}
                            <h4 className="card-title fw-bold mb-0">{item.number}</h4>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- 3. Requests for Information (RFIs) Section (Main Container) --- */}
            <div className="card shadow-lg border-0 p-4 mb-4 rounded-4">
                {/* RFI Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="card-title fw-bold mb-0">Requests for Information (RFIs)</h3>
                    {/* Submit RFI Button */}
                    <button 
                        className="btn btn-warning fw-bold d-flex align-items-center py-2 px-3" 
                        style={{backgroundColor: '#ffc107', borderColor: '#ffc107', color: '#343a40'}}
                        onClick={handleSubmitRFI}
                    >
                        <i className="bi bi-plus fs-5 me-2"></i>
                        Submit RFI
                    </button>
                </div>

                {/* RFI Card 1 */}
                {renderRfiCard(rfiItem1, mediumPriorityStyle, pendingResponseStyle)}

                {/* RFI Card 2 */}
                {renderRfiCard(rfiItem2, highPriorityStyle, inReviewStyle)}

            </div>

            {/* --- 4. AI Insights & Recommendations Section --- */}
            <div className="mb-5"> 
                {/* Section Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold mb-0 d-flex align-items-center">
                        <i className="bi bi-lightbulb fs-4 me-2" style={{color: '#0d6efd'}}></i> 
                        AI Insights & Recommendations
                    </h3>
                    {/* View All Link */}
                    <a 
                        href="#" 
                        className="text-primary text-decoration-none fw-semibold"
                        onClick={(e) => { e.preventDefault(); handleInsightAction('View All', 'All Insights'); }}
                    >
                        View All
                    </a>
                </div>

                {/* Insights Cards */}
                <div className="row g-3">
                    {/* Quality Risk Card */}
                    <div className="col-lg-4 col-md-6">
                        <div className="card border p-3 rounded-3 d-flex flex-row align-items-center">
                            <i className="bi bi-exclamation-triangle fs-4 me-3" style={{color: '#dc3545'}}></i> 
                            <div>
                                <span className="badge text-uppercase p-1 rounded-2 me-2" style={qualityRiskHighBadge}>
                                    Quality Risk
                                </span>
                                <span className="badge text-uppercase p-1 rounded-2" style={qualityRiskHighBadge}>
                                    High
                                </span>
                                <p className="mb-0 text-muted small mt-1">Weather conditions may impact concrete</p>
                            </div>
                            {/* View Details Link */}
                            <a 
                                href="#" 
                                className="btn btn-link text-decoration-none ms-auto text-primary fw-semibold"
                                onClick={(e) => { e.preventDefault(); handleInsightAction('View Details', 'Quality Risk'); }}
                            >
                                View Details
                            </a>
                        </div>
                    </div>

                    {/* Deposits Card */}
                    <div className="col-lg-4 col-md-6">
                        <div className="card border p-3 rounded-3 d-flex flex-row align-items-center">
                            <i className="bi bi-currency-dollar fs-4 me-3" style={{color: '#28a745'}}></i> 
                            <div>
                                <span className="badge text-uppercase p-1 rounded-2 me-2" style={depositsMediumBadge}>
                                    Deposits
                                </span>
                                <span className="badge text-uppercase p-1 rounded-2" style={depositsMediumBadge}>
                                    Medium
                                </span>
                                <p className="mb-0 text-muted small mt-1">$2.43k in client deposits expected</p>
                            </div>
                            {/* Process Link */}
                            <a 
                                href="#" 
                                className="btn btn-link text-decoration-none ms-auto text-primary fw-semibold"
                                onClick={(e) => { e.preventDefault(); handleInsightAction('Process', 'Deposits'); }}
                            >
                                Process
                            </a>
                        </div>
                    </div>

                    {/* Documents Card */}
                    <div className="col-lg-4 col-md-6">
                        <div className="card border p-3 rounded-3 d-flex flex-row align-items-center">
                            <i className="bi bi-file-earmark-text fs-4 me-3" style={{color: '#0d6efd'}}></i> 
                            <div>
                                <span className="badge text-uppercase p-1 rounded-2 me-2" style={documentsNewBadge}>
                                    Documents
                                </span>
                                <span className="badge text-uppercase p-1 rounded-2" style={documentsNewBadge}>
                                    New
                                </span>
                                <p className="mb-0 text-muted small mt-1">3 permit applications require</p>
                            </div>
                            {/* Review Link */}
                            <a 
                                href="#" 
                                className="btn btn-link text-decoration-none ms-auto text-primary fw-semibold"
                                onClick={(e) => { e.preventDefault(); handleInsightAction('Review', 'Documents'); }}
                            >
                                Review
                            </a>
                        </div>
                    </div>
                </div>
            </div> 

            {/* Submit RFI Modal */}
            <Modal show={showSubmitRFI} onHide={() => setShowSubmitRFI(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Submit New RFI</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleRfiSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="title"
                                value={rfiForm.title}
                                onChange={handleRfiFormChange}
                                placeholder="Enter RFI title"
                                required 
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Project</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="project"
                                value={rfiForm.project}
                                onChange={handleRfiFormChange}
                                placeholder="Enter project name"
                                required 
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={3}
                                name="description"
                                value={rfiForm.description}
                                onChange={handleRfiFormChange}
                                placeholder="Enter description"
                                required 
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Priority</Form.Label>
                            <Form.Select 
                                name="priority"
                                value={rfiForm.priority}
                                onChange={handleRfiFormChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </Form.Select>
                        </Form.Group>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={() => setShowSubmitRFI(false)}>
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                Submit
                            </Button>
                        </Modal.Footer>
                    </Form>
                </Modal.Body>
            </Modal>

            {/* Respond Modal */}
            <Modal show={showRespondModal} onHide={() => setShowRespondModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Respond to RFI: {selectedRFI}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleResponseSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Your Response</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={4}
                                name="response"
                                value={responseForm.response}
                                onChange={handleResponseFormChange}
                                placeholder="Enter your response"
                                required 
                            />
                        </Form.Group>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={() => setShowRespondModal(false)}>
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                Submit Response
                            </Button>
                        </Modal.Footer>
                    </Form>
                </Modal.Body>
            </Modal>

            {/* Options Modal */}
            <Modal show={showOptionsModal} onHide={() => setShowOptionsModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Options for RFI: {selectedRFI}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="d-grid gap-2">
                        <Button variant="outline-primary">Edit RFI</Button>
                        <Button variant="outline-success">Change Priority</Button>
                        <Button variant="outline-warning">Assign to Team Member</Button>
                        <Button variant="outline-info">Add Internal Note</Button>
                        <Button variant="outline-secondary">View History</Button>
                        <Button variant="danger">Delete RFI</Button>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowOptionsModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* View All Modal */}
            <Modal show={showViewAllModal} onHide={() => setShowViewAllModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>All AI Insights & Recommendations</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="list-group">
                        <div className="list-group-item">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="mb-1">Quality Risk</h5>
                                    <p className="mb-1">Weather conditions may impact concrete</p>
                                    <span className="badge bg-danger">High</span>
                                </div>
                                <Button variant="outline-primary">View Details</Button>
                            </div>
                        </div>
                        <div className="list-group-item">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="mb-1">Deposits</h5>
                                    <p className="mb-1">$2.43k in client deposits expected</p>
                                    <span className="badge bg-success">Medium</span>
                                </div>
                                <Button variant="outline-primary">Process</Button>
                            </div>
                        </div>
                        <div className="list-group-item">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="mb-1">Documents</h5>
                                    <p className="mb-1">3 permit applications require</p>
                                    <span className="badge bg-info">New</span>
                                </div>
                                <Button variant="outline-primary">Review</Button>
                            </div>
                        </div>
                        <div className="list-group-item">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="mb-1">Schedule Update</h5>
                                    <p className="mb-1">Project timeline adjusted due to material delivery delays</p>
                                    <span className="badge bg-warning">Medium</span>
                                </div>
                                <Button variant="outline-primary">View Details</Button>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowViewAllModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* View Details Modal */}
            <Modal show={showViewDetailsModal} onHide={() => setShowViewDetailsModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Quality Risk Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5>Weather Impact Assessment</h5>
                    <p><strong>Risk Level:</strong> High</p>
                    <p><strong>Affected Areas:</strong> Concrete pouring, exterior work</p>
                    <p><strong>Forecast:</strong> Rain expected for next 3 days</p>
                    <p><strong>Recommendations:</strong></p>
                    <ul>
                        <li>Delay concrete pouring by 4 days</li>
                        <li>Prepare protective covers for exposed materials</li>
                        <li>Reschedule exterior painting</li>
                    </ul>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowViewDetailsModal(false)}>
                        Close
                    </Button>
                    <Button variant="primary">Acknowledge</Button>
                </Modal.Footer>
            </Modal>

            {/* Process Modal */}
            <Modal show={showProcessModal} onHide={() => setShowProcessModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Process Deposits</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5>Pending Client Deposits</h5>
                    <p><strong>Total Expected:</strong> $2,430</p>
                    
                    <div className="mb-3">
                        <p><strong>Johnson Family:</strong> $1,200 - Due: 10/15/2024</p>
                        <Button variant="outline-primary" size="sm" className="me-2">Send Reminder</Button>
                        <Button variant="outline-success" size="sm">Mark as Paid</Button>
                    </div>
                    
                    <div className="mb-3">
                        <p><strong>Smith Residence:</strong> $1,230 - Due: 10/18/2024</p>
                        <Button variant="outline-primary" size="sm" className="me-2">Send Reminder</Button>
                        <Button variant="outline-success" size="sm">Mark as Paid</Button>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowProcessModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Review Modal */}
            <Modal show={showReviewModal} onHide={() => setShowReviewModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Review Documents</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5>Permit Applications Requiring Review</h5>
                    
                    <div className="mb-3">
                        <p><strong>Electrical Permit - Unit 12</strong></p>
                        <p>Submitted: 10/10/2024 | Status: Pending Review</p>
                        <Button variant="outline-primary" size="sm" className="me-2">View Document</Button>
                        <Button variant="outline-success" size="sm">Approve</Button>
                    </div>
                    
                    <div className="mb-3">
                        <p><strong>Plumbing Permit - Unit 8</strong></p>
                        <p>Submitted: 10/11/2024 | Status: Pending Review</p>
                        <Button variant="outline-primary" size="sm" className="me-2">View Document</Button>
                        <Button variant="outline-success" size="sm">Approve</Button>
                    </div>
                    
                    <div className="mb-3">
                        <p><strong>HVAC Permit - Unit 15</strong></p>
                        <p>Submitted: 10/12/2024 | Status: Pending Review</p>
                        <Button variant="outline-primary" size="sm" className="me-2">View Document</Button>
                        <Button variant="outline-success" size="sm">Approve</Button>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowReviewModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default RequestForInformationBootstrap;