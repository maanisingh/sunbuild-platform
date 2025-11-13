import React, { useState } from 'react';
// 👇 --- All imports merged here --- 👇
import { Container, Row, Col, Card, ProgressBar, Button, ButtonGroup, Table, Badge, Form, Modal } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    // New dropdown icons
    faChevronDown,
    faChevronUp,
    faChartLine,
    faStar,
    // Old dashboard icons
    faBriefcase,
    faClock,
    faSearch,
    faTasks,
    faEllipsisH,
    faFile,
    faBuilding,
    faDesktop,
    faLayerGroup,
    faFolder,
    faTruck,
    faChevronLeft,
    faChevronRight,
    faPlus,
    faCalendarAlt,
    faExclamationTriangle,
    faPiggyBank,
    faFileAlt,
} from '@fortawesome/free-solid-svg-icons';
import { MdOutlineCalendarToday } from 'react-icons/md';
import { Chart } from 'react-google-charts'; // For Gantt Chart

// =================================================================
//   ProjectTimeline (Gantt Chart) Component
// =================================================================

const ganttColumns = [
    { type: 'string', label: 'Task ID' },
    { type: 'string', label: 'Task Name' },
    { type: 'string', label: 'Assignee' },
    { type: 'date', label: 'Start Date' },
    { type: 'date', label: 'End Date' },
    { type: 'number', label: 'Duration' },
    { type: 'number', label: 'Percent Complete' },
    { type: 'string', label: 'Dependencies' },
];

const ganttTasks = [
    { id: 'planning', name: 'Planning Phase', assignee: 'Sarah Johnson', start: new Date(2025, 2, 28), end: new Date(2025, 4, 10), duration: null, percent: 100, dependencies: null, status: 'Completed', details: '5 tasks + 2 weeks', color: '#6A5ACD' },
    { id: 'requirements', name: 'Requirements Gathering', assignee: 'Mike Chen', start: new Date(2025, 4, 12), end: new Date(2025, 4, 30), duration: null, percent: 100, dependencies: 'planning', status: 'Completed', details: '', color: '#CD5C5C' },
    { id: 'userResearch', name: 'User Research', assignee: 'Emma Wilson', start: new Date(2025, 5, 1), end: new Date(2025, 5, 20), duration: null, percent: 75, dependencies: 'requirements', status: 'In Progress', details: '', color: '#FF8C00' },
    { id: 'compAnalysis', name: 'Competitive Analysis', assignee: 'David Park', start: new Date(2025, 5, 22), end: new Date(2025, 6, 5), duration: null, percent: 25, dependencies: 'userResearch', status: 'At Risk', details: '', color: '#8A2BE2' },
    { id: 'designPhase', name: 'Design Phase', assignee: 'Lisa Rodriguez', start: new Date(2025, 6, 6), end: new Date(2025, 7, 15), duration: null, percent: 0, dependencies: 'compAnalysis', status: 'Not Started', details: '8 tasks + 3 weeks', color: '#696969' },
    { id: 'wireframing', name: 'Wireframing', assignee: 'Alex Turner', start: new Date(2025, 7, 16), end: new Date(2025, 7, 30), duration: null, percent: 0, dependencies: 'designPhase', status: 'Not Started', details: '', color: '#32CD32' },
    { id: 'visualDesign', name: 'Visual Design', assignee: 'Sophie Kim', start: new Date(2025, 8, 1), end: new Date(2025, 8, 25), duration: null, percent: 0, dependencies: 'wireframing', status: 'Not Started', details: '', color: '#FF4500' },
];

const ganttRowsFormatted = ganttTasks.map(task => [
    task.id,
    task.name,
    task.assignee,
    task.start,
    task.end,
    task.duration,
    task.percent,
    task.dependencies,
]);

const ganttData = [ganttColumns, ...ganttRowsFormatted];

const rowHeight = 38;
const chartHeight = (ganttTasks.length * rowHeight) + 60;

const ganttOptions = {
    height: chartHeight,
    gantt: {
        trackHeight: rowHeight,
        percentEnabled: true,
        criticalPathEnabled: true,
        criticalPathStyle: {
            stroke: '#e64a19',
            strokeWidth: 4,
        },
        innerGridTrack: { fill: '#fff' },
        innerGridDarkTrack: { fill: '#fff' },
        barHeight: 20,
        shadowEnabled: false,
        arrow: {
            angle: 100,
            width: 5,
            color: '#555',
            radius: 0,
        },

        labelStyle: {
            fontSize: 0,
            color: 'transparent'
        },

        palette: ganttTasks.map(task => task.color),
    },
};

const ProjectTimeline = () => {
    const [timeScale, setTimeScale] = useState('Month');

    const getChartOptions = () => {
        let hAxisOptions = {};
        const minDate = new Date(2025, 2, 1);
        const maxDate = new Date(2025, 8, 30);

        if (timeScale === 'Day') {
            hAxisOptions = {
                format: 'MMM dd',
                gridlines: { count: 15 },
                viewWindowMode: 'explicit',
                viewWindow: { min: minDate, max: new Date(2025, 3, 30) },
            };
        } else if (timeScale === 'Week') {
            hAxisOptions = {
                format: 'MMM dd',
                gridlines: { count: 10 },
                viewWindowMode: 'explicit',
                viewWindow: { min: minDate, max: new Date(2025, 5, 30) },
            };
        } else { // default 'Month'
            hAxisOptions = {
                format: 'MMM yyyy',
                gridlines: { count: 7 },
                viewWindowMode: 'explicit',
                viewWindow: { min: minDate, max: maxDate },
            };
        }

        return {
            ...ganttOptions,
            hAxis: hAxisOptions,
        };
    };

    return (
        <Card className="shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">Project Timeline</h5>
                <ButtonGroup size="sm">
                    <Button
                        variant={timeScale === 'Day' ? 'primary' : 'outline-primary'}
                        onClick={() => setTimeScale('Day')}
                        style={{ backgroundColor: timeScale === 'Day' ? '#6C5CE7' : 'transparent', color: timeScale === 'Day' ? 'white' : '#6C5CE7', borderColor: '#6C5CE7' }}
                    >
                        Day
                    </Button>
                    <Button
                        variant={timeScale === 'Week' ? 'primary' : 'outline-primary'}
                        onClick={() => setTimeScale('Week')}
                        style={{ backgroundColor: timeScale === 'Week' ? '#6C5CE7' : 'transparent', color: timeScale === 'Week' ? 'white' : '#6C5CE7', borderColor: '#6C5CE7' }}
                    >
                        Week
                    </Button>
                    <Button
                        variant={timeScale === 'Month' ? 'primary' : 'outline-primary'}
                        onClick={() => setTimeScale('Month')}
                        style={{ backgroundColor: timeScale === 'Month' ? '#6C5CE7' : 'transparent', color: timeScale === 'Month' ? 'white' : '#6C5CE7', borderColor: '#6C5CE7' }}
                    >
                        Month
                    </Button>
                </ButtonGroup>
            </Card.Header>
            <Card.Body className="d-flex p-0">

                {/* --- Left Sidebar (Figma-like) --- */}
                <div style={{
                    width: '250px',
                    minWidth: '200px',
                    borderRight: '1px solid #eee',
                    flexShrink: 0,
                }}>
                    {/* Sidebar Header */}
                    <div className="d-flex justify-content-between align-items-center" style={{ padding: '16px 20px', borderBottom: '1px solid #eee' }}>
                        <h6 className="mb-0 text-muted">Tasks</h6>
                        <Button variant="link" size="sm" className="text-decoration-none p-0 text-primary">
                            <FontAwesomeIcon icon={faPlus} className="me-1" /> Add
                        </Button>
                    </div>
                    {/* Sidebar Task List */}
                    <div style={{ padding: '10px 20px' }}>
                        {ganttTasks.map((task, index) => (
                            <div
                                key={task.id}
                                className="mb-0"
                                style={{
                                    height: `${rowHeight}px`,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center'
                                }}
                            >
                                <div className="d-flex align-items-center">
                                    <span style={{
                                        display: 'inline-block',
                                        width: '10px',
                                        height: '10px',
                                        borderRadius: '50%',
                                        backgroundColor: task.color,
                                        marginRight: '8px'
                                    }}></span>
                                    <span className="fw-medium text-dark">{task.name}</span>
                                </div>
                                {task.details && <small className="d-block text-muted ms-4">{task.details}</small>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- Right Google Gantt Chart --- */}
                <div style={{ flexGrow: 1, overflowX: 'auto', paddingTop: '10px' }}>
                    <Chart
                        chartType="Gantt"
                        width="100%"
                        height={chartHeight}
                        data={ganttData}
                        options={getChartOptions()}
                        loader={<div>Loading Chart...</div>}
                    />
                </div>
            </Card.Body>
            {/* --- Footer --- */}
            <Card.Footer className="d-flex justify-content-between align-items-center small text-muted p-3">
                <div>
                    Project Progress: 25% <ProgressBar now={25} variant="primary" className="d-inline-block ms-2" style={{ width: '80px', height: '6px' }} />
                </div>
                <div>
                    Timeline: Mar 1 - Aug 30, 2025 | <span style={{ color: '#e64a19', fontWeight: 'bold' }}>&#9679; Critical Path</span>
                </div>
                <div>
                    <span className="text-success">&#9679; Completed (3)</span>
                    <span className="text-warning ms-3">&#9679; In Progress (5)</span>
                </div>
            </Card.Footer>
        </Card>
    );
};


// =================================================================
//   Main OwnerDashboard Component
// =================================================================

const OwnerDashboard = () => {
    // State for new dropdown
    const [isOrgDropdownOpen, setIsOrgDropdownOpen] = useState(true);

    // State for 3 cards
    const [isJobCardHovered, setIsJobCardHovered] = useState(false);
    const [isTodoCardHovered, setIsTodoCardHovered] = useState(false);
    const [isCalendarCardHovered, setIsCalendarCardHovered] = useState(false);

    // State for AI Insights Modal
    const [showInsightModal, setShowInsightModal] = useState(false);
    const [selectedInsight, setSelectedInsight] = useState(null);

    // State for To Do List
    const [todos, setTodos] = useState([
        {
            id: 1,
            title: 'Foundation Inspection',
            time: '10:32 AM',
            description: 'Scheduled inspection for Sunview project site A',
            assignee: 'John Davis',
            assigneeInitials: 'JD',
            assigneeColor: '#2196f3',
            priority: 'HIGH',
            priorityColor: 'danger',
            icon: faBuilding,
            iconBgColor: '#ffebee',
            iconColor: 'text-danger'
        },
        {
            id: 2,
            title: 'Material Delivery',
            time: '9:15 AM',
            description: 'Lumber shipment arrival for Aspen Living project',
            assignee: 'Sarah Mitchell',
            assigneeInitials: 'SM',
            assigneeColor: '#4caf50',
            priority: 'HIGH',
            priorityColor: 'danger',
            icon: faTruck,
            iconBgColor: '#fff3e0',
            iconColor: 'text-warning'
        }
    ]);

    const [showAddTodoForm, setShowAddTodoForm] = useState(false);
    const [newTodo, setNewTodo] = useState({
        title: '',
        time: '',
        description: '',
        assignee: '',
        priority: 'MEDIUM'
    });

    // Calendar variables
    const now = new Date();
    const currentMonth = now.toLocaleString('default', { month: 'long' });
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const todayDate = now.getDate();

    // Style for 3 cards
    const cardStyle = (isHovered) => ({
        transition: 'all 0.3s ease',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isHovered
            ? '0 4px 12px rgba(0, 0, 0, 0.15)'
            : '0 2px 6px rgba(0, 0, 0, 0.05)',
        backgroundColor: '#fff',
        borderRadius: '16px',
    });

    // Function to add new task
    const handleAddTodo = () => {
        if (newTodo.title.trim() === '') return;

        const id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
        const priorityColorMap = { 'HIGH': 'danger', 'MEDIUM': 'warning', 'LOW': 'primary' };
        const priorityColor = priorityColorMap[newTodo.priority] || 'secondary';

        const todoToAdd = {
            id,
            title: newTodo.title,
            time: newTodo.time || '12:00 PM',
            description: newTodo.description,
            assignee: newTodo.assignee || 'Unassigned',
            assigneeInitials: newTodo.assignee ?
                newTodo.assignee.split(' ').map(n => n[0]).join('').toUpperCase() :
                'UA',
            assigneeColor: '#6c757d',
            priority: newTodo.priority,
            priorityColor,
            icon: faTasks,
            iconBgColor: '#f5f5f5',
            iconColor: 'text-secondary'
        };

        setTodos([...todos, todoToAdd]);
        setNewTodo({ title: '', time: '', description: '', assignee: '', priority: 'MEDIUM' });
        setShowAddTodoForm(false);
    };

    // Function to handle AI insight click
    const handleInsightClick = (insight) => {
        setSelectedInsight(insight);
        setShowInsightModal(true);
    };

    // AI Insights data
    const aiInsights = [
        {
            id: 1,
            type: 'Quality Risk',
            badge: 'HIGH',
            badgeColor: 'danger',
            description: 'Weather conditions may impact concrete...',
            icon: faExclamationTriangle,
            iconBgColor: '#fff0f0',
            iconColor: 'text-danger',
            details: 'Heavy rain is expected in the next 48 hours. It is strongly recommended to postpone concrete pouring to prevent structural integrity damage and ensure project quality standards are met.',
            action: 'View Details'
        },
        {
            id: 2,
            type: 'Deposits',
            badge: 'MEDIUM',
            badgeColor: 'secondary',
            description: '$245k in client deposits expected',
            icon: faPiggyBank,
            iconBgColor: '#e6f7f0',
            iconColor: 'text-success',
            details: 'Customer deposits from Oceanview Condos and Lakeside Retail Park are awaiting processing. Processing these funds will update the project\'s financial status and unlock the next phase of funding.',
            action: 'Process'
        },
        {
            id: 3,
            type: 'Documents',
            badge: 'NEW',
            badgeColor: 'primary',
            description: '3 permit applications require review',
            icon: faFileAlt,
            iconBgColor: '#e6f0ff',
            iconColor: 'text-primary',
            details: 'There are three new permit applications pending review: 1) Area C electrical permit, 2) Area D plumbing permit, 3) Area A final inspection. Please review and approve or request changes.',
            action: 'Review'
        }
    ];

    return (
        <div className="container mt-4">

            {/* --- ORGANIZATION MANAGEMENT header --- */}
            <div
                className="d-flex align-items-center p-2 rounded mb-2"
                style={{
                    backgroundColor: '#FFF8E1',
                    borderRadius: '16px 16px 0 0',
                    border: '1px solid #d6c99d',
                }}
            >
                <div
                    className="d-flex align-items-center justify-content-center text-white rounded me-3"
                    style={{
                        width: '30px',
                        height: '30px',
                        backgroundColor: '#9C27B0',
                        borderRadius: '10px',
                    }}
                >
                    <FontAwesomeIcon icon={faBriefcase} />
                </div>
                <div>
                    <h6 className="mb-0 fw-semibold" style={{ color: '#333' }}>
                        Organization Management
                    </h6>
                </div>

                {/* Dropdown Toggle Icon */}
                <div
                    className="ms-auto d-flex align-items-center justify-content-center"
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: '#f0e6ff',
                        cursor: 'pointer',
                    }}
                    onClick={() => setIsOrgDropdownOpen(!isOrgDropdownOpen)}
                >
                    {/* Icon changes based on state */}
                    <FontAwesomeIcon
                        icon={isOrgDropdownOpen ? faChevronUp : faChevronDown}
                        size="sm"
                        style={{ color: '#666' }}
                    />
                </div>
            </div>

            {/* --- Dropdown Panel --- */}
            {isOrgDropdownOpen && (
                <div className="mb-4">
                    <div
                        className="p-3 rounded shadow-sm"
                        style={{
                            backgroundColor: '#fff',
                            border: '1px solid #e0e0e0',
                            borderRadius: '8px',
                            padding: '16px',
                        }}
                    >
                        {/* Organization 1: Aspen Homes */}
                        <div className="mb-4">
                            <div className="d-flex align-items-center mb-2">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle me-2"
                                    style={{ width: '24px', height: '24px', backgroundColor: '#6c5ce7' }}
                                >
                                    <FontAwesomeIcon icon={faStar} className="text-white" size="xs" />
                                </div>
                                <div>
                                    <div className="fw-bold">Aspen Homes</div>
                                    <small className="text-muted">Quality. Trust. Excellence.</small>
                                </div>
                            </div>

                            <div className="row g-3">
                                {[
                                    { label: 'Users', value: '1', percent: '200.00%' },
                                    { label: 'Active Projects', value: '2', percent: '200.00%' },
                                    { label: 'Completed', value: '2', percent: '200.00%' },
                                    { label: 'Growth', value: '2', percent: '200.00%' },
                                    { label: 'Deadlines', value: '2', percent: '200.00%' },
                                    { label: 'Revenue', value: '2', percent: '200.00%' },
                                ].map((item, idx) => (
                                    <div key={idx} className="col-md-2">
                                        <div
                                            className="p-3 bg-white border rounded shadow-sm"
                                            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                                        >
                                            <div className="d-flex justify-content-between mb-1">
                                                <span className="fw-medium" style={{ fontSize: '0.85rem' }}>{item.label}</span>
                                                <span className="text-success" style={{ fontSize: '0.75rem' }}>{item.percent}</span>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-end">
                                                <span className="fw-bold" style={{ fontSize: '1rem' }}>{item.value}</span>
                                                <FontAwesomeIcon icon={faChartLine} size="xs" className="text-success" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Organization 2: Sunview Custom Homes */}
                        <div className="mb-4">
                            <div className="d-flex align-items-center mb-2">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle me-2"
                                    style={{ width: '24px', height: '24px', backgroundColor: '#6c5ce7' }}
                                >
                                    <FontAwesomeIcon icon={faStar} className="text-white" size="xs" />
                                </div>
                                <div>
                                    <div className="fw-bold">Sunview Custom Homes</div>
                                    <small className="text-muted">Building Dreams, One Home at a Time</small>
                                </div>
                            </div>

                            <div className="row g-3">
                                {[
                                    { label: 'Users', value: '1', percent: '200.00%' },
                                    { label: 'Active Projects', value: '2', percent: '200.00%' },
                                    { label: 'Completed', value: '2', percent: '200.00%' },
                                    { label: 'Growth', value: '2', percent: '200.00%' },
                                    { label: 'Deadlines', value: '2', percent: '200.00%' },
                                    { label: 'Revenue', value: '2', percent: '200.00%' },
                                ].map((item, idx) => (
                                    <div key={idx} className="col-md-2">
                                        <div
                                            className="p-3 bg-white border rounded shadow-sm"
                                            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                                        >
                                            <div className="d-flex justify-content-between mb-1">
                                                <span className="fw-medium" style={{ fontSize: '0.85rem' }}>{item.label}</span>
                                                <span className="text-success" style={{ fontSize: '0.75rem' }}>{item.percent}</span>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-end">
                                                <span className="fw-bold" style={{ fontSize: '1rem' }}>{item.value}</span>
                                                <FontAwesomeIcon icon={faChartLine} size="xs" className="text-success" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- Your new 3-card row --- */}
            <Row>
                {/* Recent Jobs */}
                <Col md={4} className="mb-4">
                    <Card
                        className="shadow-sm"
                        style={{
                            ...cardStyle(isJobCardHovered),
                            border: '1px solid #eee',
                        }}
                        onMouseEnter={() => setIsJobCardHovered(true)}
                        onMouseLeave={() => setIsJobCardHovered(false)}
                    >
                        <Card.Header
                            className="d-flex justify-content-between align-items-center"
                            style={{ borderRadius: '12px 12px 0 0', padding: '15px 20px', backgroundColor: '#fff', borderBottom: '1px solid #f0f0f0' }}
                        >
                            <div>
                                <div className="d-flex align-items-center mb-1">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle me-2"
                                        style={{ width: '36px', height: '36px', backgroundColor: '#f0e6ff' }}
                                    >
                                        <FontAwesomeIcon icon={faClock} className="text-purple" />
                                    </div>
                                    <div>
                                        <Card.Title className="mb-0 fw-bold">Recent Jobs</Card.Title>
                                        <small className="text-muted">Track project progress</small>
                                    </div>
                                </div>
                            </div>
                            <small className="text-muted">Apr 25</small>
                        </Card.Header>
                        <Card.Body style={{ padding: '15px 20px' }}>
                            {/* Project 1 */}
                            <div className="d-flex align-items-center mb-3 p-2 bg-light rounded">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle me-2"
                                    style={{ width: '30px', height: '30px', backgroundColor: '#e8f5e9' }}
                                >
                                    <FontAwesomeIcon icon={faFile} className="text-success" />
                                </div>
                                <div className="flex-grow-1">
                                    <span className="fw-medium">Project 1</span>
                                </div>
                                <span className="fw-bold text-success ms-2">87%</span>
                            </div>
                            <ProgressBar now={87} variant="success" className="mb-3" style={{ height: '6px' }} />
                            {/* Project 2 */}
                            <div className="d-flex align-items-center mb-3 p-2 bg-light rounded">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle me-2"
                                    style={{ width: '30px', height: '30px', backgroundColor: '#e3f2fd' }}
                                >
                                    <FontAwesomeIcon icon={faDesktop} className="text-primary" />
                                </div>
                                <div className="flex-grow-1">
                                    <span className="fw-medium">Project 2</span>
                                </div>
                                <span className="fw-bold text-primary ms-2">100%</span>
                            </div>
                            <ProgressBar now={100} variant="primary" className="mb-3" style={{ height: '6px' }} />
                            {/* Project 3 */}
                            <div className="d-flex align-items-center mb-3 p-2 bg-light rounded">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle me-2"
                                    style={{ width: '30px', height: '30px', backgroundColor: '#f3e5f5' }}
                                >
                                    <FontAwesomeIcon icon={faLayerGroup} className="text-secondary" />
                                </div>
                                <div className="flex-grow-1">
                                    <span className="fw-medium">Project 3</span>
                                </div>
                                <span className="fw-bold text-secondary ms-2">75%</span>
                            </div>
                            <ProgressBar now={75} variant="secondary" className="mb-3" style={{ height: '6px' }} />
                            {/* Project 4 */}
                            <div className="d-flex align-items-center mb-3 p-2 bg-light rounded">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle me-2"
                                    style={{ width: '30px', height: '30px', backgroundColor: '#fff3e0' }}
                                >
                                    <FontAwesomeIcon icon={faFolder} className="text-warning" />
                                </div>
                                <div className="flex-grow-1">
                                    <span className="fw-medium">Project 4</span>
                                </div>
                                <span className="fw-bold text-warning ms-2">75%</span>
                            </div>
                            <ProgressBar now={75} variant="warning" className="mb-3" style={{ height: '6px' }} />
                        </Card.Body>
                    </Card>
                </Col>

                {/* To Do List - MODIFIED */}
                <Col md={4} className="mb-4">
                    <Card
                        style={{
                            ...cardStyle(isTodoCardHovered),
                            border: '1px solid #f0f0f0',
                        }}
                        onMouseEnter={() => setIsTodoCardHovered(true)}
                        onMouseLeave={() => setIsTodoCardHovered(false)}
                    >
                        <Card.Header
                            className="d-flex justify-content-between align-items-center"
                            style={{
                                padding: '16px 20px',
                                borderRadius: '16px 16px 0 0',
                                backgroundColor: '#fff',
                                borderBottom: '1px solid #f0f0f0',
                            }}
                        >
                            <div className="d-flex align-items-center">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle me-3"
                                    style={{ width: '40px', height: '40px', backgroundColor: '#fff3e0' }}
                                >
                                    <FontAwesomeIcon icon={faTasks} className="text-warning" />
                                </div>
                                <div>
                                    <Card.Title className="mb-0 fw-bold fs-5">To Do List</Card.Title>
                                    <small className="text-muted d-block">Critical tasks requiring attention</small>
                                </div>
                            </div>
                            <div className="d-flex gap-2">
                                <button className="btn btn-sm btn-outline-secondary px-3">View All</button>
                                <button
                                    className="btn btn-sm btn-warning px-3"
                                    onClick={() => setShowAddTodoForm(!showAddTodoForm)}
                                >
                                    Add New
                                </button>
                            </div>
                        </Card.Header>
                        <Card.Body style={{ padding: '20px' }}>
                            {/* Search Bar */}
                            <div className="input-group mb-3" style={{ borderRadius: '12px', border: '1px solid #e0e0e0', overflow: 'hidden', backgroundColor: '#fafafa' }}>
                                <span className="input-group-text bg-transparent border-0"><FontAwesomeIcon icon={faSearch} className="text-muted" /></span>
                                <Form.Control type="text" className="border-0 bg-transparent" placeholder="Search" style={{ boxShadow: 'none' }} />
                                <span className="input-group-text bg-transparent border-0"><FontAwesomeIcon icon={faEllipsisH} className="text-muted" /></span>
                            </div>

                            {/* Add New Todo Form */}
                            {showAddTodoForm && (
                                <div className="mb-3 p-3 border rounded" style={{ backgroundColor: '#f8f9fa', borderRadius: '12px' }}>
                                    <div className="mb-2">
                                        <Form.Control
                                            type="text"
                                            className="form-control-sm"
                                            placeholder="Task title"
                                            value={newTodo.title}
                                            onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
                                        />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Control
                                            type="text"
                                            className="form-control-sm"
                                            placeholder="Time (e.g., 10:00 AM)"
                                            value={newTodo.time}
                                            onChange={(e) => setNewTodo({ ...newTodo, time: e.target.value })}
                                        />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Control
                                            as="textarea"
                                            className="form-control-sm"
                                            placeholder="Description"
                                            rows="2"
                                            value={newTodo.description}
                                            onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
                                        />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Control
                                            type="text"
                                            className="form-control-sm"
                                            placeholder="Assignee name"
                                            value={newTodo.assignee}
                                            onChange={(e) => setNewTodo({ ...newTodo, assignee: e.target.value })}
                                        />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Select
                                            className="form-select-sm"
                                            value={newTodo.priority}
                                            onChange={(e) => setNewTodo({ ...newTodo, priority: e.target.value })}
                                        >
                                            <option value="LOW">Low Priority</option>
                                            <option value="MEDIUM">Medium Priority</option>
                                            <option value="HIGH">High Priority</option>
                                        </Form.Select>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button
                                            className="btn btn-sm btn-primary"
                                            onClick={handleAddTodo}
                                        >
                                            Add Task
                                        </button>
                                        <button
                                            className="btn btn-sm btn-secondary"
                                            onClick={() => setShowAddTodoForm(false)}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Tabs */}
                            <div className="d-flex mb-3" style={{ borderRadius: '12px', overflow: 'hidden', backgroundColor: '#fff8e1' }}>
                                <button className="btn btn-sm flex-grow-1 text-dark fw-bold" style={{ backgroundColor: '#fff', border: '1px solid #ffc107', borderRadius: '12px', color: '#ffc107' }}>Today</button>
                                <button className="btn btn-sm flex-grow-1 text-dark fw-bold" style={{ backgroundColor: 'transparent', border: 'none', borderRadius: '12px', color: '#333' }}>Week</button>
                            </div>

                            {/* Todo Items */}
                            {todos.map((todo) => (
                                <div key={todo.id} className="d-flex align-items-start p-3 mb-3 rounded" style={{ backgroundColor: '#fafafa', border: '1px solid #f0f0f0', borderRadius: '12px' }}>
                                    <div className="d-flex align-items-center justify-content-center rounded-circle me-3" style={{ width: '32px', height: '32px', backgroundColor: todo.iconBgColor }}>
                                        <FontAwesomeIcon icon={todo.icon} className={todo.iconColor} />
                                    </div>
                                    <div className="flex-grow-1">
                                        <div className="fw-medium mb-1">{todo.title}</div>
                                        <small className="text-muted d-block mb-1">{todo.time}</small>
                                        <div className="small text-muted mb-2">{todo.description}</div>
                                        <div className="d-flex align-items-center">
                                            <div className="d-flex align-items-center justify-content-center rounded-circle me-2" style={{ width: '28px', height: '28px', backgroundColor: todo.assigneeColor, color: 'white' }}>
                                                {todo.assigneeInitials}
                                            </div>
                                            <small>{todo.assignee}</small>
                                        </div>
                                    </div>
                                    <span className={`badge bg-${todo.priorityColor} ms-2`} style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '8px' }}>
                                        {todo.priority}
                                    </span>
                                </div>
                            ))}
                        </Card.Body>
                    </Card>
                </Col>

                {/* Calendar */}
                <Col md={4} className="mb-4">
                    <Card
                        style={{
                            ...cardStyle(isCalendarCardHovered),
                            border: '1px solid #e9ecef',
                            padding: '20px',
                        }}
                        onMouseEnter={() => setIsCalendarCardHovered(true)}
                        onMouseLeave={() => setIsCalendarCardHovered(false)}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#fff0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MdOutlineCalendarToday size={16} color="#e74c10" />
                                </div>
                                <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>{currentMonth}</h5>
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                    <FontAwesomeIcon icon={faChevronLeft} size="xs" style={{ color: '#6c757d' }} />
                                </div>
                                <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                    <FontAwesomeIcon icon={faChevronRight} size="xs" style={{ color: '#6c757d' }} />
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                                <div key={day} style={{ textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#6c757d', padding: '4px' }}>
                                    {day}
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
                            {daysArray.map((day, index) => (
                                <div key={index} style={{ textAlign: 'center', fontSize: '12px', padding: '8px', borderRadius: '4px', backgroundColor: day === todayDate ? '#6c5ce7' : 'transparent', color: day === todayDate ? 'white' : '#2d3436', cursor: 'pointer', transition: 'background-color 0.2s' }}>
                                    {day}
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* --- Yesterday's section 1] Project Timeline --- */}
            <Row className="mt-3">
                <Col md={12}>
                    <ProjectTimeline />
                </Col>
            </Row>

            {/* --- Yesterday's section 2] CLIENT INFORMATION --- */}
            <Row className="mt-4">
                <Col md={12}>
                    <Card className="shadow-sm">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">Client Information</h5>
                            <Button variant="link" size="sm" className="text-decoration-none">View All</Button>
                        </Card.Header>
                        <Card.Body>
                            <Table responsive striped hover className="align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>Sales Deposit</th>
                                        <th>Client Name</th>
                                        <th>Procurement</th>
                                        <th>Title 4</th>
                                        <th>Title 5</th>
                                        <th>Title 6</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>$15,000</td>
                                        <td>Acme Corp</td>
                                        <td>On Schedule</td>
                                        <td>Data Here</td>
                                        <td>Data Here</td>
                                        <td>Data Here</td>
                                    </tr>
                                    <tr>
                                        <td colSpan="6" className="text-center text-muted">No more client data available.</td>
                                    </tr>
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* --- Yesterday's section 3] AI INSIGHTS & RECOMMENDATIONS --- */}
            <Row className="mt-4 mb-4">
                <Col md={12}>
                    <Card className="shadow-sm">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">AI Insights & Recommendations</h5>
                            <Button variant="link" size="sm" className="text-decoration-none">View All</Button>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                {/* Insight Card 1: Quality Risk */}
                                <Col md={4} className="mb-3 mb-md-0">
                                    <div className="d-flex align-items-start p-3 border rounded">
                                        <div className="d-flex align-items-center justify-content-center rounded-circle me-3" style={{ width: '40px', height: '40px', backgroundColor: '#fff0f0' }}>
                                            <FontAwesomeIcon icon={faExclamationTriangle} className="text-danger" />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="fw-bold">Quality Risk</span>
                                                <Badge bg="danger">HIGH</Badge>
                                            </div>
                                            <small className="text-muted d-block">Weather conditions may impact concrete...</small>
                                            <Button variant="link" size="sm" className="p-0 text-decoration-none" onClick={() => handleInsightClick(aiInsights[0])}>View Details</Button>
                                        </div>
                                    </div>
                                </Col>

                                {/* Insight Card 2: Deposits */}
                                <Col md={4} className="mb-3 mb-md-0">
                                    <div className="d-flex align-items-start p-3 border rounded">
                                        <div className="d-flex align-items-center justify-content-center rounded-circle me-3" style={{ width: '40px', height: '40px', backgroundColor: '#e6f7f0' }}>
                                            <FontAwesomeIcon icon={faPiggyBank} className="text-success" />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="fw-bold">Deposits</span>
                                                <Badge bg="secondary">MEDIUM</Badge>
                                            </div>
                                            <small className="text-muted d-block">$245k in client deposits expected</small>
                                            <Button variant="link" size="sm" className="p-0 text-decoration-none" onClick={() => handleInsightClick(aiInsights[1])}>Process</Button>
                                        </div>
                                    </div>
                                </Col>

                                {/* Insight Card 3: Documents */}
                                <Col md={4}>
                                    <div className="d-flex align-items-start p-3 border rounded">
                                        <div className="d-flex align-items-center justify-content-center rounded-circle me-3" style={{ width: '40px', height: '40px', backgroundColor: '#e6f0ff' }}>
                                            <FontAwesomeIcon icon={faFileAlt} className="text-primary" />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="fw-bold">Documents</span>
                                                <Badge bg="primary">NEW</Badge>
                                            </div>
                                            <small className="text-muted d-block">3 permit applications require review</small>
                                            <Button variant="link" size="sm" className="p-0 text-decoration-none" onClick={() => handleInsightClick(aiInsights[2])}>Review</Button>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* AI Insight Details Modal */}
            <Modal show={showInsightModal} onHide={() => setShowInsightModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{selectedInsight?.type}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedInsight && (
                        <>
                            <p><strong>Status:</strong> <Badge bg={selectedInsight.badgeColor}>{selectedInsight.badge}</Badge></p>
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

export default OwnerDashboard;