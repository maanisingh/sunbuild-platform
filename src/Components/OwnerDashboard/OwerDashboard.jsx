import React, { useState } from 'react';
import { Container, Row, Col, Card, ProgressBar, Button, ButtonGroup, Table, Badge, Form, Modal } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faChevronDown, faChevronUp, faChartLine, faStar, faBriefcase, faClock, faSearch, faTasks, faEllipsisH, faFile, faBuilding, faDesktop, faLayerGroup, faFolder, faTruck, faChevronLeft, faChevronRight, faPlus, faCalendarAlt, faExclamationTriangle, faPiggyBank, faFileAlt, faTimes,
} from '@fortawesome/free-solid-svg-icons';
import { MdOutlineCalendarToday } from 'react-icons/md';
import { Chart } from 'react-google-charts';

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

const initialGanttTasks = [
    { id: 'planning', name: 'Planning Phase', assignee: 'Sarah Johnson', start: new Date(2025, 2, 28), end: new Date(2025, 4, 10), duration: null, percent: 100, dependencies: null, status: 'Completed', details: '5 tasks + 2 weeks', color: '#6A5ACD' },
    { id: 'requirements', name: 'Requirements Gathering', assignee: 'Mike Chen', start: new Date(2025, 4, 12), end: new Date(2025, 4, 30), duration: null, percent: 100, dependencies: 'planning', status: 'Completed', details: '', color: '#CD5C5C' },
    { id: 'userResearch', name: 'User Research', assignee: 'Emma Wilson', start: new Date(2025, 5, 1), end: new Date(2025, 5, 20), duration: null, percent: 75, dependencies: 'requirements', status: 'In Progress', details: '', color: '#FF8C00' },
    { id: 'compAnalysis', name: 'Competitive Analysis', assignee: 'David Park', start: new Date(2025, 5, 22), end: new Date(2025, 6, 5), duration: null, percent: 25, dependencies: 'userResearch', status: 'At Risk', details: '', color: '#8A2BE2' },
    { id: 'designPhase', name: 'Design Phase', assignee: 'Lisa Rodriguez', start: new Date(2025, 6, 6), end: new Date(2025, 7, 15), duration: null, percent: 0, dependencies: 'compAnalysis', status: 'Not Started', details: '8 tasks + 3 weeks', color: '#696969' },
    { id: 'wireframing', name: 'Wireframing', assignee: 'Alex Turner', start: new Date(2025, 7, 16), end: new Date(2025, 7, 30), duration: null, percent: 0, dependencies: 'designPhase', status: 'Not Started', details: '', color: '#32CD32' },
    { id: 'visualDesign', name: 'Visual Design', assignee: 'Sophie Kim', start: new Date(2025, 8, 1), end: new Date(2025, 8, 25), duration: null, percent: 0, dependencies: 'wireframing', status: 'Not Started', details: '', color: '#FF4500' },
];

const rowHeight = 38;

const ganttOptions = {
    height: 300,
    gantt: {
        trackHeight: rowHeight,
        percentEnabled: true,
        criticalPathEnabled: true,
        criticalPathStyle: { stroke: '#e64a19', strokeWidth: 4 },
        innerGridTrack: { fill: '#fff' },
        innerGridDarkTrack: { fill: '#fff' },
        barHeight: 20,
        shadowEnabled: false,
        arrow: { angle: 100, width: 5, color: '#555', radius: 0 },
        labelStyle: { fontSize: 0, color: 'transparent' },
    },
};

const ProjectTimeline = () => {
    const [timeScale, setTimeScale] = useState('Month');
    const [ganttTasks, setGanttTasks] = useState(initialGanttTasks);
    const [showAddTaskModal, setShowAddTaskModal] = useState(false);
    const [newTask, setNewTask] = useState({
        id: '', name: '', assignee: '', startDate: '', endDate: '', percent: 0, dependencies: '', status: 'Not Started', details: '', color: '#6A5ACD'
    });

    const chartHeight = (ganttTasks.length * rowHeight) + 60;
    const ganttRowsFormatted = ganttTasks.map(task => [task.id, task.name, task.assignee, task.start, task.end, task.duration, task.percent, task.dependencies]);
    const ganttData = [ganttColumns, ...ganttRowsFormatted];

    const getChartOptions = () => {
        let hAxisOptions = {};
        const minDate = new Date(2025, 2, 1);
        const maxDate = new Date(2025, 8, 30);

        if (timeScale === 'Day') {
            hAxisOptions = { format: 'MMM dd', gridlines: { count: 15 }, viewWindowMode: 'explicit', viewWindow: { min: minDate, max: new Date(2025, 3, 30) } };
        } else if (timeScale === 'Week') {
            hAxisOptions = { format: 'MMM dd', gridlines: { count: 10 }, viewWindowMode: 'explicit', viewWindow: { min: minDate, max: new Date(2025, 5, 30) } };
        } else {
            hAxisOptions = { format: 'MMM yyyy', gridlines: { count: 7 }, viewWindowMode: 'explicit', viewWindow: { min: minDate, max: maxDate } };
        }

        return { ...ganttOptions, height: chartHeight, hAxis: hAxisOptions, gantt: { ...ganttOptions.gantt, palette: ganttTasks.map(task => task.color) } };
    };

    const handleAddTask = () => {
        if (!newTask.name.trim() || !newTask.assignee.trim()) return;
        
        const taskId = newTask.name.toLowerCase().replace(/\s+/g, '');
        const startDate = new Date(newTask.startDate);
        const endDate = new Date(newTask.endDate);
        
        setGanttTasks([...ganttTasks, {
            id: taskId, name: newTask.name, assignee: newTask.assignee, start: startDate, end: endDate,
            duration: null, percent: parseInt(newTask.percent), dependencies: newTask.dependencies || null,
            status: newTask.status, details: newTask.details, color: newTask.color
        }]);
        
        setNewTask({ id: '', name: '', assignee: '', startDate: '', endDate: '', percent: 0, dependencies: '', status: 'Not Started', details: '', color: '#6A5ACD' });
        setShowAddTaskModal(false);
    };

    return (
        <Card className="shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">Project Timeline</h5>
                <ButtonGroup size="sm">
                    {['Day', 'Week', 'Month'].map(scale => (
                        <Button
                            key={scale}
                            variant={timeScale === scale ? 'primary' : 'outline-primary'}
                            onClick={() => setTimeScale(scale)}
                            style={{ backgroundColor: timeScale === scale ? '#6C5CE7' : 'transparent', color: timeScale === scale ? 'white' : '#6C5CE7', borderColor: '#6C5CE7' }}
                        >
                            {scale}
                        </Button>
                    ))}
                </ButtonGroup>
            </Card.Header>
            <Card.Body className="d-flex p-0">
                <div style={{ width: '250px', minWidth: '200px', borderRight: '1px solid #eee', flexShrink: 0 }}>
                    <div className="d-flex justify-content-between align-items-center" style={{ padding: '16px 20px', borderBottom: '1px solid #eee' }}>
                        <h6 className="mb-0 text-muted">Tasks</h6>
                        <Button variant="link" size="sm" className="text-decoration-none p-0 text-primary" onClick={() => setShowAddTaskModal(true)}>
                            <FontAwesomeIcon icon={faPlus} className="me-1" /> Add
                        </Button>
                    </div>
                    <div style={{ padding: '10px 20px' }}>
                        {ganttTasks.map((task) => (
                            <div key={task.id} className="mb-0" style={{ height: `${rowHeight}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div className="d-flex align-items-center">
                                    <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: task.color, marginRight: '8px' }}></span>
                                    <span className="fw-medium text-dark">{task.name}</span>
                                </div>
                                {task.details && <small className="d-block text-muted ms-4">{task.details}</small>}
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ flexGrow: 1, overflowX: 'auto', paddingTop: '10px' }}>
                    <Chart chartType="Gantt" width="100%" height={chartHeight} data={ganttData} options={getChartOptions()} loader={<div>Loading Chart...</div>} />
                </div>
            </Card.Body>
            <Card.Footer className="d-flex justify-content-between align-items-center small text-muted p-3">
                <div>Project Progress: 25% <ProgressBar now={25} variant="primary" className="d-inline-block ms-2" style={{ width: '80px', height: '6px' }} /></div>
                <div>Timeline: Mar 1 - Aug 30, 2025 | <span style={{ color: '#e64a19', fontWeight: 'bold' }}>&#9679; Critical Path</span></div>
                <div><span className="text-success">&#9679; Completed (3)</span><span className="text-warning ms-3">&#9679; In Progress (5)</span></div>
            </Card.Footer>

            <Modal show={showAddTaskModal} onHide={() => setShowAddTaskModal(false)} centered size="lg">
                <Modal.Header closeButton><Modal.Title>Add New Task</Modal.Title></Modal.Header>
                <Modal.Body>
                    <Form>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Task Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter task name" value={newTask.name} onChange={(e) => setNewTask({ ...newTask, name: e.target.value })} required />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Assignee</Form.Label>
                                    <Form.Control type="text" placeholder="Enter assignee name" value={newTask.assignee} onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })} required />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Start Date</Form.Label>
                                    <Form.Control type="date" value={newTask.startDate} onChange={(e) => setNewTask({ ...newTask, startDate: e.target.value })} required />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>End Date</Form.Label>
                                    <Form.Control type="date" value={newTask.endDate} onChange={(e) => setNewTask({ ...newTask, endDate: e.target.value })} required />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Progress (%)</Form.Label>
                                    <Form.Control type="number" min="0" max="100" value={newTask.percent} onChange={(e) => setNewTask({ ...newTask, percent: e.target.value })} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Status</Form.Label>
                                    <Form.Select value={newTask.status} onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}>
                                        <option value="Not Started">Not Started</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                        <option value="At Risk">At Risk</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Dependencies</Form.Label>
                                    <Form.Control type="text" placeholder="Enter task IDs (comma separated)" value={newTask.dependencies} onChange={(e) => setNewTask({ ...newTask, dependencies: e.target.value })} />
                                    <Form.Text className="text-muted">Enter task IDs this task depends on (e.g., planning,requirements)</Form.Text>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Task Color</Form.Label>
                                    <Form.Select value={newTask.color} onChange={(e) => setNewTask({ ...newTask, color: e.target.value })}>
                                        <option value="#6A5ACD">Slate Blue</option>
                                        <option value="#CD5C5C">Indian Red</option>
                                        <option value="#FF8C00">Dark Orange</option>
                                        <option value="#8A2BE2">Blue Violet</option>
                                        <option value="#696969">Dim Gray</option>
                                        <option value="#32CD32">Lime Green</option>
                                        <option value="#FF4500">Orange Red</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Details</Form.Label>
                            <Form.Control as="textarea" rows={2} placeholder="Enter task details (optional)" value={newTask.details} onChange={(e) => setNewTask({ ...newTask, details: e.target.value })} />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowAddTaskModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleAddTask}>Add Task</Button>
                </Modal.Footer>
            </Modal>
        </Card>
    );
};

// =================================================================
//   Main OwnerDashboard Component
// =================================================================

const OwnerDashboard = () => {
    // States
    const [isOrgDropdownOpen, setIsOrgDropdownOpen] = useState(true);
    const [isJobCardHovered, setIsJobCardHovered] = useState(false);
    const [isTodoCardHovered, setIsTodoCardHovered] = useState(false);
    const [isCalendarCardHovered, setIsCalendarCardHovered] = useState(false);
    const [showInsightModal, setShowInsightModal] = useState(false);
    const [selectedInsight, setSelectedInsight] = useState(null);
    const [showAllClients, setShowAllClients] = useState(false);
    const [showAllInsights, setShowAllInsights] = useState(false);
    const [showAddTodoForm, setShowAddTodoForm] = useState(false);
    const [todoTab, setTodoTab] = useState('today');
    const [showAllTodos, setShowAllTodos] = useState(false);
    
    // Calendar states
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [showEventModal, setShowEventModal] = useState(false);
    
    // Initial data
    const [todos, setTodos] = useState([
        { id: 1, title: 'Foundation Inspection', time: '10:32 AM', description: 'Scheduled inspection for Sunview project site A', assignee: 'John Davis', assigneeInitials: 'JD', assigneeColor: '#2196f3', priority: 'HIGH', priorityColor: 'danger', icon: faBuilding, iconBgColor: '#ffebee', iconColor: 'text-danger', date: new Date() },
        { id: 2, title: 'Material Delivery', time: '9:15 AM', description: 'Lumber shipment arrival for Aspen Living project', assignee: 'Sarah Mitchell', assigneeInitials: 'SM', assigneeColor: '#4caf50', priority: 'HIGH', priorityColor: 'danger', icon: faTruck, iconBgColor: '#fff3e0', iconColor: 'text-warning', date: new Date() },
        { id: 3, title: 'Design Review Meeting', time: '2:00 PM', description: 'Review wireframes for client approval', assignee: 'Alex Turner', assigneeInitials: 'AT', assigneeColor: '#9c27b0', priority: 'MEDIUM', priorityColor: 'warning', icon: faDesktop, iconBgColor: '#e3f2fd', iconColor: 'text-primary', date: new Date(new Date().setDate(new Date().getDate() + 1)) },
        { id: 4, title: 'Site Survey', time: '11:00 AM', description: 'Topographical survey for new development', assignee: 'Emma Wilson', assigneeInitials: 'EW', assigneeColor: '#ff9800', priority: 'LOW', priorityColor: 'primary', icon: faFolder, iconBgColor: '#e8f5e9', iconColor: 'text-success', date: new Date(new Date().setDate(new Date().getDate() + 3)) },
        { id: 5, title: 'Budget Review', time: '3:30 PM', description: 'Quarterly budget analysis with finance team', assignee: 'Michael Chen', assigneeInitials: 'MC', assigneeColor: '#607d8b', priority: 'MEDIUM', priorityColor: 'warning', icon: faFileAlt, iconBgColor: '#f3e5f5', iconColor: 'text-secondary', date: new Date(new Date().setDate(new Date().getDate() + 5)) }
    ]);
    
    const [newTodo, setNewTodo] = useState({ title: '', time: '', description: '', assignee: '', priority: 'MEDIUM' });
    const [events, setEvents] = useState([
        { date: new Date(2023, 6, 5), title: 'Project Meeting', time: '10:00 AM', type: 'meeting' },
        { date: new Date(2023, 6, 12), title: 'Site Inspection', time: '2:00 PM', type: 'inspection' },
        { date: new Date(2023, 6, 18), title: 'Client Presentation', time: '3:30 PM', type: 'presentation' },
        { date: new Date(2023, 6, 25), title: 'Deadline: Phase 1', time: '5:00 PM', type: 'deadline' },
        { date: new Date(2023, 6, 28), title: 'Team Building Event', time: 'All Day', type: 'event' }
    ]);
    const [newEvent, setNewEvent] = useState({ title: '', time: '', type: 'meeting' });
    
    // Helper functions
    const cardStyle = (isHovered) => ({
        transition: 'all 0.3s ease',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 4px 12px rgba(0, 0, 0, 0.15)' : '0 2px 6px rgba(0, 0, 0, 0.05)',
        backgroundColor: '#fff',
        borderRadius: '16px',
    });
    
    const getMonthName = (date) => date.toLocaleString('default', { month: 'long' });
    const getYear = (date) => date.getFullYear();
    const getDaysInMonth = (date) => new Date(getYear(date), date.getMonth() + 1, 0).getDate();
    const getFirstDayOfMonth = (date) => new Date(getYear(date), date.getMonth(), 1).getDay();
    const getEventColor = (type) => {
        const colors = { meeting: '#4285F4', inspection: '#34A853', presentation: '#FBBC05', deadline: '#EA4335', event: '#9C27B0' };
        return colors[type] || '#757575';
    };
    
    const getFilteredTodos = () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (showAllTodos) return todos;
        
        if (todoTab === 'today') {
            return todos.filter(todo => {
                const todoDate = new Date(todo.date);
                todoDate.setHours(0, 0, 0, 0);
                return todoDate.getTime() === today.getTime();
            });
        } else if (todoTab === 'week') {
            const weekFromNow = new Date(today);
            weekFromNow.setDate(weekFromNow.getDate() + 7);
            return todos.filter(todo => {
                const todoDate = new Date(todo.date);
                return todoDate >= today && todoDate <= weekFromNow;
            });
        }
        return todos;
    };
    
    const getEventsForDate = (day) => {
        const dateToCheck = new Date(getYear(currentDate), currentDate.getMonth(), day);
        return events.filter(event => 
            event.date.getDate() === dateToCheck.getDate() &&
            event.date.getMonth() === dateToCheck.getMonth() &&
            event.date.getFullYear() === dateToCheck.getFullYear()
        );
    };
    
    const renderCalendarDays = () => {
        const daysInMonth = getDaysInMonth(currentDate);
        const firstDayOfMonth = getFirstDayOfMonth(currentDate);
        const days = [];
        const today = new Date();
        
        for (let i = 0; i < firstDayOfMonth; i++) {
            days.push(<div key={`empty-${i}`} style={{ padding: '8px' }}></div>);
        }
        
        for (let day = 1; day <= daysInMonth; day++) {
            const dateToCheck = new Date(getYear(currentDate), currentDate.getMonth(), day);
            const isToday = dateToCheck.getDate() === today.getDate() && dateToCheck.getMonth() === today.getMonth() && dateToCheck.getFullYear() === today.getFullYear();
            const isSelected = dateToCheck.getDate() === selectedDate.getDate() && dateToCheck.getMonth() === selectedDate.getMonth() && dateToCheck.getFullYear() === selectedDate.getFullYear();
            const dayEvents = getEventsForDate(day);
            
            days.push(
                <div 
                    key={day} 
                    style={{ 
                        padding: '8px', 
                        borderRadius: '4px', 
                        backgroundColor: isToday ? '#6c5ce7' : isSelected ? '#f0f0f0' : 'transparent', 
                        color: isToday ? 'white' : '#2d3436', 
                        cursor: 'pointer', 
                        transition: 'background-color 0.2s',
                        border: isSelected ? '1px solid #6c5ce7' : 'none',
                        position: 'relative'
                    }}
                    onClick={() => {
                        setSelectedDate(dateToCheck);
                        setShowEventModal(true);
                    }}
                >
                    <div style={{ fontSize: '12px', fontWeight: isToday ? 'bold' : 'normal' }}>{day}</div>
                    {dayEvents.length > 0 && (
                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2px' }}>
                            {dayEvents.slice(0, 3).map((event, idx) => (
                                <div key={idx} style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: getEventColor(event.type), margin: '0 1px' }} />
                            ))}
                        </div>
                    )}
                </div>
            );
        }
        
        return days;
    };
    
    // Event handlers
    const handleAddTodo = () => {
        if (!newTodo.title.trim()) return;
        
        const id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
        const priorityColorMap = { 'HIGH': 'danger', 'MEDIUM': 'warning', 'LOW': 'primary' };
        const priorityColor = priorityColorMap[newTodo.priority] || 'secondary';
        
        setTodos([...todos, {
            id, title: newTodo.title, time: newTodo.time || '12:00 PM', description: newTodo.description,
            assignee: newTodo.assignee || 'Unassigned',
            assigneeInitials: newTodo.assignee ? newTodo.assignee.split(' ').map(n => n[0]).join('').toUpperCase() : 'UA',
            assigneeColor: '#6c757d', priority: newTodo.priority, priorityColor,
            icon: faTasks, iconBgColor: '#f5f5f5', iconColor: 'text-secondary', date: new Date()
        }]);
        
        setNewTodo({ title: '', time: '', description: '', assignee: '', priority: 'MEDIUM' });
        setShowAddTodoForm(false);
    };
    
    const handleAddEvent = () => {
        if (!newEvent.title.trim()) return;
        
        setEvents([...events, { date: selectedDate, title: newEvent.title, time: newEvent.time || '12:00 PM', type: newEvent.type }]);
        setNewEvent({ title: '', time: '', type: 'meeting' });
        setShowEventModal(false);
    };
    
    const handleInsightClick = (insight) => {
        setSelectedInsight(insight);
        setShowInsightModal(true);
    };
    
    const navigateToPreviousMonth = () => setCurrentDate(new Date(getYear(currentDate), currentDate.getMonth() - 1, 1));
    const navigateToNextMonth = () => setCurrentDate(new Date(getYear(currentDate), currentDate.getMonth() + 1, 1));
    const navigateToToday = () => {
        setCurrentDate(new Date());
        setSelectedDate(new Date());
    };
    
    // Data
    const allClientData = [
        { salesDeposit: '$15,000', clientName: 'Acme Corp', procurement: 'On Schedule', title4: 'Data Here', title5: 'Data Here', title6: 'Data Here' },
        { salesDeposit: '$22,500', clientName: 'Tech Solutions', procurement: 'Delayed', title4: 'Data Here', title5: 'Data Here', title6: 'Data Here' },
        { salesDeposit: '$18,000', clientName: 'Global Industries', procurement: 'On Schedule', title4: 'Data Here', title5: 'Data Here', title6: 'Data Here' },
        { salesDeposit: '$30,000', clientName: 'Innovation Labs', procurement: 'Ahead', title4: 'Data Here', title5: 'Data Here', title6: 'Data Here' },
        { salesDeposit: '$12,000', clientName: 'Creative Studios', procurement: 'On Schedule', title4: 'Data Here', title5: 'Data Here', title6: 'Data Here' },
        { salesDeposit: '$25,000', clientName: 'Enterprise Systems', procurement: 'Delayed', title4: 'Data Here', title5: 'Data Here', title6: 'Data Here' },
    ];
    
    const allAiInsights = [
        { id: 1, type: 'Quality Risk', badge: 'HIGH', badgeColor: 'danger', description: 'Weather conditions may impact concrete...', icon: faExclamationTriangle, iconBgColor: '#fff0f0', iconColor: 'text-danger', details: 'Heavy rain is expected in next 48 hours. It is strongly recommended to postpone concrete pouring to prevent structural integrity damage and ensure project quality standards are met.', action: 'View Details' },
        { id: 2, type: 'Deposits', badge: 'MEDIUM', badgeColor: 'secondary', description: '$245k in client deposits expected', icon: faPiggyBank, iconBgColor: '#e6f7f0', iconColor: 'text-success', details: 'Customer deposits from Oceanview Condos and Lakeside Retail Park are awaiting processing. Processing these funds will update the project\'s financial status and unlock the next phase of funding.', action: 'Process' },
        { id: 3, type: 'Documents', badge: 'NEW', badgeColor: 'primary', description: '3 permit applications require review', icon: faFileAlt, iconBgColor: '#e6f0ff', iconColor: 'text-primary', details: 'There are three new permit applications pending review: 1) Area C electrical permit, 2) Area D plumbing permit, 3) Area A final inspection. Please review and approve or request changes.', action: 'Review' },
        { id: 4, type: 'Staffing', badge: 'MEDIUM', badgeColor: 'warning', description: '2 contractors available for next week', icon: faBriefcase, iconBgColor: '#fff8e1', iconColor: 'text-warning', details: 'Two contractors have confirmed availability for next week: Mike Johnson (Carpentry) and Sarah Davis (Electrical). Both can be assigned to the Riverside project which is behind schedule.', action: 'Assign' },
        { id: 5, type: 'Budget Alert', badge: 'HIGH', badgeColor: 'danger', description: '3 projects over budget by 15% or more', icon: faExclamationTriangle, iconBgColor: '#ffebee', iconColor: 'text-danger', details: 'Three projects are significantly over budget: Downtown Tower (22% over), Riverside Complex (18% over), and Parkside Development (15% over). Review expense reports and consider cost-cutting measures.', action: 'Review' },
        { id: 6, type: 'Supply Chain', badge: 'LOW', badgeColor: 'info', description: 'Lumber prices expected to drop next week', icon: faTruck, iconBgColor: '#e8f5e9', iconColor: 'text-success', details: 'Market analysis indicates lumber prices are expected to drop by approximately 8% next week. Consider postponing non-urgent lumber purchases to take advantage of lower prices.', action: 'View Details' }
    ];
    
    const displayedClientData = showAllClients ? allClientData : allClientData.slice(0, 1);
    const displayedInsights = showAllInsights ? allAiInsights : allAiInsights.slice(0, 3);
    const filteredTodos = getFilteredTodos();

    return (
        <div className="container mt-4">
            {/* ORGANIZATION MANAGEMENT header */}
            <div className="d-flex align-items-center p-2 rounded mb-2" style={{ backgroundColor: '#FFF8E1', borderRadius: '16px 16px 0 0', border: '1px solid #d6c99d' }}>
                <div className="d-flex align-items-center justify-content-center text-white rounded me-3" style={{ width: '30px', height: '30px', backgroundColor: '#9C27B0', borderRadius: '10px' }}>
                    <FontAwesomeIcon icon={faBriefcase} />
                </div>
                <div><h6 className="mb-0 fw-semibold" style={{ color: '#333' }}>Organization Management</h6></div>
                <div className="ms-auto d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#f0e6ff', cursor: 'pointer' }} onClick={() => setIsOrgDropdownOpen(!isOrgDropdownOpen)}>
                    <FontAwesomeIcon icon={isOrgDropdownOpen ? faChevronUp : faChevronDown} size="sm" style={{ color: '#666' }} />
                </div>
            </div>

            {/* Dropdown Panel */}
            {isOrgDropdownOpen && (
                <div className="mb-4">
                    <div className="p-3 rounded shadow-sm" style={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px', padding: '16px' }}>
                        {/* Organization 1: Aspen Homes */}
                        <div className="mb-4">
                            <div className="d-flex align-items-center mb-2">
                                <div className="d-flex align-items-center justify-content-center rounded-circle me-2" style={{ width: '24px', height: '24px', backgroundColor: '#6c5ce7' }}>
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
                                        <div className="p-3 bg-white border rounded shadow-sm" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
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
                                <div className="d-flex align-items-center justify-content-center rounded-circle me-2" style={{ width: '24px', height: '24px', backgroundColor: '#6c5ce7' }}>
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
                                        <div className="p-3 bg-white border rounded shadow-sm" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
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

            {/* 3-card row */}
            <Row>
                {/* Recent Jobs */}
                <Col md={4} className="mb-4">
                    <Card className="shadow-sm" style={{ ...cardStyle(isJobCardHovered), border: '1px solid #eee' }} onMouseEnter={() => setIsJobCardHovered(true)} onMouseLeave={() => setIsJobCardHovered(false)}>
                        <Card.Header className="d-flex justify-content-between align-items-center" style={{ borderRadius: '12px 12px 0 0', padding: '15px 20px', backgroundColor: '#fff', borderBottom: '1px solid #f0f0f0' }}>
                            <div>
                                <div className="d-flex align-items-center mb-1">
                                    <div className="d-flex align-items-center justify-content-center rounded-circle me-2" style={{ width: '36px', height: '36px', backgroundColor: '#f0e6ff' }}>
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
                            {[
                                { name: 'Project 1', icon: faFile, color: 'success', progress: 87 },
                                { name: 'Project 2', icon: faDesktop, color: 'primary', progress: 100 },
                                { name: 'Project 3', icon: faLayerGroup, color: 'secondary', progress: 75 },
                                { name: 'Project 4', icon: faFolder, color: 'warning', progress: 75 }
                            ].map((project, idx) => (
                                <div key={idx}>
                                    <div className="d-flex align-items-center mb-3 p-2 bg-light rounded">
                                        <div className="d-flex align-items-center justify-content-center rounded-circle me-2" style={{ width: '30px', height: '30px', backgroundColor: project.color === 'success' ? '#e8f5e9' : project.color === 'primary' ? '#e3f2fd' : project.color === 'secondary' ? '#f3e5f5' : '#fff3e0' }}>
                                            <FontAwesomeIcon icon={project.icon} className={`text-${project.color}`} />
                                        </div>
                                        <div className="flex-grow-1"><span className="fw-medium">{project.name}</span></div>
                                        <span className={`fw-bold text-${project.color} ms-2`}>{project.progress}%</span>
                                    </div>
                                    <ProgressBar now={project.progress} variant={project.color} className="mb-3" style={{ height: '6px' }} />
                                </div>
                            ))}
                        </Card.Body>
                    </Card>
                </Col>

                {/* To Do List - MODIFIED */}
                <Col md={4} className="mb-4">
                    <Card style={{ ...cardStyle(isTodoCardHovered), border: '1px solid #f0f0f0' }} onMouseEnter={() => setIsTodoCardHovered(true)} onMouseLeave={() => setIsTodoCardHovered(false)}>
                        <Card.Header className="d-flex justify-content-between align-items-center" style={{ padding: '16px 20px', borderRadius: '16px 16px 0 0', backgroundColor: '#fff', borderBottom: '1px solid #f0f0f0' }}>
                            <div className="d-flex align-items-center">
                                <div className="d-flex align-items-center justify-content-center rounded-circle me-3" style={{ width: '40px', height: '40px', backgroundColor: '#fff3e0' }}>
                                    <FontAwesomeIcon icon={faTasks} className="text-warning" />
                                </div>
                                <div>
                                    <Card.Title className="mb-0 fw-bold fs-5">To Do List</Card.Title>
                                    <small className="text-muted d-block">Critical tasks requiring attention</small>
                                </div>
                            </div>
                            <div className="d-flex gap-2">
                                <button className="btn btn-sm btn-outline-secondary px-3" onClick={() => setShowAllTodos(!showAllTodos)}>
                                    {showAllTodos ? "Show Less" : "View All"}
                                </button>
                                <button className="btn btn-sm btn-warning px-3" onClick={() => setShowAddTodoForm(!showAddTodoForm)}>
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
                                        <Form.Control type="text" className="form-control-sm" placeholder="Task title" value={newTodo.title} onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })} />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Control type="text" className="form-control-sm" placeholder="Time (e.g., 10:00 AM)" value={newTodo.time} onChange={(e) => setNewTodo({ ...newTodo, time: e.target.value })} />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Control as="textarea" className="form-control-sm" placeholder="Description" rows="2" value={newTodo.description} onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })} />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Control type="text" className="form-control-sm" placeholder="Assignee name" value={newTodo.assignee} onChange={(e) => setNewTodo({ ...newTodo, assignee: e.target.value })} />
                                    </div>
                                    <div className="mb-2">
                                        <Form.Select className="form-select-sm" value={newTodo.priority} onChange={(e) => setNewTodo({ ...newTodo, priority: e.target.value })}>
                                            <option value="LOW">Low Priority</option>
                                            <option value="MEDIUM">Medium Priority</option>
                                            <option value="HIGH">High Priority</option>
                                        </Form.Select>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm btn-primary" onClick={handleAddTodo}>Add Task</button>
                                        <button className="btn btn-sm btn-secondary" onClick={() => setShowAddTodoForm(false)}>Cancel</button>
                                    </div>
                                </div>
                            )}

                            {/* Tabs */}
                            {!showAllTodos && (
                                <div className="d-flex mb-3" style={{ borderRadius: '12px', overflow: 'hidden', backgroundColor: '#fff8e1' }}>
                                    {['today', 'week'].map(tab => (
                                        <button 
                                            key={tab}
                                            className="btn btn-sm flex-grow-1 text-dark fw-bold" 
                                            style={{ 
                                                backgroundColor: todoTab === tab ? '#fff' : 'transparent', 
                                                border: todoTab === tab ? '1px solid #ffc107' : 'none', 
                                                borderRadius: '12px', 
                                                color: todoTab === tab ? '#ffc107' : '#333' 
                                            }} 
                                            onClick={() => setTodoTab(tab)}
                                        >
                                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Todo Items */}
                            {filteredTodos.length > 0 ? (
                                filteredTodos.map((todo) => (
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
                                ))
                            ) : (
                                <div className="text-center py-4 text-muted">
                                    {showAllTodos ? 'No tasks available.' : (todoTab === 'today' ? 'No tasks scheduled for today.' : 'No tasks scheduled for this week.')}
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                {/* Calendar - MODIFIED */}
                <Col md={4} className="mb-4">
                    <Card style={{ ...cardStyle(isCalendarCardHovered), border: '1px solid #e9ecef', padding: '20px' }} onMouseEnter={() => setIsCalendarCardHovered(true)} onMouseLeave={() => setIsCalendarCardHovered(false)}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#fff0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MdOutlineCalendarToday size={16} color="#e74c10" />
                                </div>
                                <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>{getMonthName(currentDate)}</h5>
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={navigateToPreviousMonth}>
                                    <FontAwesomeIcon icon={faChevronLeft} size="xs" style={{ color: '#6c757d' }} />
                                </div>
                                <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={navigateToNextMonth}>
                                    <FontAwesomeIcon icon={faChevronRight} size="xs" style={{ color: '#6c757d' }} />
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                                <div key={day} style={{ textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#6c757d', padding: '4px' }}>{day}</div>
                            ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
                            {renderCalendarDays()}
                        </div>
                        <div className="d-flex justify-content-between mt-3">
                            <Button variant="outline-secondary" size="sm" onClick={navigateToToday} style={{ fontSize: '12px', padding: '4px 8px' }}>Today</Button>
                            <div style={{ display: 'flex', gap: '8px', fontSize: '12px' }}>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#4285F4', marginRight: '4px' }}></div>
                                    <span>Meeting</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#34A853', marginRight: '4px' }}></div>
                                    <span>Inspection</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#EA4335', marginRight: '4px' }}></div>
                                    <span>Deadline</span>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Project Timeline */}
            <Row className="mt-3">
                <Col md={12}>
                    <ProjectTimeline />
                </Col>
            </Row>

            {/* CLIENT INFORMATION */}
            <Row className="mt-4">
                <Col md={12}>
                    <Card className="shadow-sm">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">Client Information</h5>
                            <Button variant="link" size="sm" className="text-decoration-none" onClick={() => setShowAllClients(!showAllClients)}>
                                {showAllClients ? "Show Less" : "View All"}
                            </Button>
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
                                    {displayedClientData.map((client, index) => (
                                        <tr key={index}>
                                            <td>{client.salesDeposit}</td>
                                            <td>{client.clientName}</td>
                                            <td>{client.procurement}</td>
                                            <td>{client.title4}</td>
                                            <td>{client.title5}</td>
                                            <td>{client.title6}</td>
                                        </tr>
                                    ))}
                                    {!showAllClients && (
                                        <tr>
                                            <td colSpan="6" className="text-center text-muted">No more client data available.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* AI INSIGHTS & RECOMMENDATIONS */}
            <Row className="mt-4 mb-4">
                <Col md={12}>
                    <Card className="shadow-sm">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">AI Insights & Recommendations</h5>
                            <Button variant="link" size="sm" className="text-decoration-none" onClick={() => setShowAllInsights(!showAllInsights)}>
                                {showAllInsights ? "Show Less" : "View All"}
                            </Button>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                {displayedInsights.map((insight) => (
                                    <Col md={4} className="mb-3 mb-md-0" key={insight.id}>
                                        <div className="d-flex align-items-start p-3 border rounded">
                                            <div className="d-flex align-items-center justify-content-center rounded-circle me-3" style={{ width: '40px', height: '40px', backgroundColor: insight.iconBgColor }}>
                                                <FontAwesomeIcon icon={insight.icon} className={insight.iconColor} />
                                            </div>
                                            <div className="flex-grow-1">
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <span className="fw-bold">{insight.type}</span>
                                                    <Badge bg={insight.badgeColor}>{insight.badge}</Badge>
                                                </div>
                                                <small className="text-muted d-block">{insight.description}</small>
                                                <Button variant="link" size="sm" className="p-0 text-decoration-none" onClick={() => handleInsightClick(insight)}>{insight.action}</Button>
                                            </div>
                                        </div>
                                    </Col>
                                ))}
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
                    <Button variant="secondary" onClick={() => setShowInsightModal(false)}>Close</Button>
                    <Button variant="primary" onClick={() => { alert(`Action '${selectedInsight?.action}' completed!`); setShowInsightModal(false); }}>
                        {selectedInsight?.action}
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Calendar Event Modal */}
            <Modal show={showEventModal} onHide={() => setShowEventModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h6 className="mb-3">Events for this day:</h6>
                    {getEventsForDate(selectedDate.getDate()).length > 0 ? (
                        <div className="mb-4">
                            {getEventsForDate(selectedDate.getDate()).map((event, index) => (
                                <div key={index} className="d-flex align-items-center mb-2 p-2 border rounded">
                                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: getEventColor(event.type), marginRight: '10px' }} />
                                    <div className="flex-grow-1">
                                        <div className="fw-medium">{event.title}</div>
                                        <small className="text-muted">{event.time}</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted mb-4">No events scheduled for this day.</p>
                    )}
                    
                    <h6 className="mb-3">Add new event:</h6>
                    <Form.Group className="mb-3">
                        <Form.Label>Event Title</Form.Label>
                        <Form.Control type="text" placeholder="Enter event title" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Time</Form.Label>
                        <Form.Control type="text" placeholder="e.g., 10:00 AM" value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Event Type</Form.Label>
                        <Form.Select value={newEvent.type} onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}>
                            <option value="meeting">Meeting</option>
                            <option value="inspection">Inspection</option>
                            <option value="presentation">Presentation</option>
                            <option value="deadline">Deadline</option>
                            <option value="event">Event</option>
                        </Form.Select>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowEventModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleAddEvent}>Add Event</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default OwnerDashboard;