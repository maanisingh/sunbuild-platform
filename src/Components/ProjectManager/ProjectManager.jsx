import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Dropdown } from 'react-bootstrap';
import { MdOutlineArrowForward } from 'react-icons/md';
import './ProjectManager.css'; 

// --- Mock Data ---
const mockTasks = [
    { id: 1, title: "Review electrical plans for Phase 2", project: "South Shore Estates", assigned: "Mike Chen", due: "15/01/2024", priority: "High", status: "In Progress" },
    { id: 2, title: "Schedule concrete pour for foundation", project: "Lakefront Custom", assigned: "Jane Doe", due: "20/12/2023", priority: "Urgent", status: "Open" },
    { id: 3, title: "Final structural sign-off", project: "Sunset Tower", assigned: "Team Lead", due: "05/11/2023", priority: "Medium", status: "Completed" },
    { id: 4, title: "Confirm material specs with supplier", project: "South Shore Estates", assigned: "Mike Chen", due: "25/01/2024", priority: "Low", status: "Open" },
];

const mockToDos = [
    { id: 1, title: "Foundation Inspection", time: "10:32 AM", project: "Sunview project site A", priority: "HIGH", icon: "🚨" },
    { id: 2, title: "Material Delivery", time: "9:15 AM", project: "Aspen Living project", priority: "HIGH", icon: "🚚" },
    { id: 3, title: "Client Walkthrough", time: "2:00 PM", project: "Pine Hills Phase 3", priority: "MED", icon: "🤝" },
    { id: 4, title: "Safety Audit", time: "3:30 PM", project: "All Sites", priority: "LOW", icon: "👷" },
];

const initialMockGanttData = [
    { title: "Planning Phase", status: "5 tasks • 2 weeks", assigned: "Sarah Johnson", color: "#4a86e8", dot: '•' },
    { title: "Requirements Gathering", status: "Completed", assigned: "Mike Chen", color: "#4caf50", dot: '•' },
    { title: "User Research", status: "In Progress", assigned: "Emma Wilson", color: "#2196f3", dot: '•' },
    { title: "Competitive Analysis", status: "At Risk", assigned: "David Park", color: "#ff9800", dot: '•' },
    { title: "Design Phase", status: "8 tasks • 3 weeks", assigned: "Lisa Rodriguez", color: "#9c27b0", dot: '•' },
    { title: "Wireframing", status: "Not Started", assigned: "Alex Turner", color: "#666666", dot: '•' },
    { title: "Visual Design", status: "Not Started", assigned: "Sophie Kim", color: "#f44336", dot: '•' },
];

// --- Helper Functions ---
const hexToRgb = (hex) => {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `${r}, ${g}, ${b}`;
};

// --- Components ---

const StatCard = ({ icon, label, value, iconColor }) => {
    const rgb = iconColor.startsWith('#') ? hexToRgb(iconColor) : iconColor;
    const iconContainerStyle = { backgroundColor: `rgba(${rgb}, 0.1)` }; 
    const iconStyle = { color: iconColor }; 

    return (
        <div className="stat-card">
            <div className="icon-label-group">
                <div className="icon-wrapper-bg" style={iconContainerStyle}> 
                    <span className="icon-display" style={iconStyle}>{icon}</span>
                </div>
            </div>
            <p className="card-value">{value}</p>
            <span className="card-label">{label}</span> 
        </div>
    );
};

// 1. Left Section: Task Management
const TaskManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterProject, setFilterProject] = useState('All Projects');
    const [showAddTaskModal, setShowAddTaskModal] = useState(false);
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [taskFormData, setTaskFormData] = useState({
        title: '', project: '', assigned: '', due: '', priority: 'Medium', status: 'Open'
    });
    const [filterOptions, setFilterOptions] = useState({
        priority: 'All',
        status: 'All',
        dateRange: 'All'
    });
    
    const filteredTasks = mockTasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesProject = filterProject === 'All Projects' || task.project === filterProject;
        const matchesPriority = filterOptions.priority === 'All' || task.priority === filterOptions.priority;
        const matchesStatus = filterOptions.status === 'All' || task.status === filterOptions.status;
        return matchesSearch && matchesProject && matchesPriority && matchesStatus;
    });

    const projectOptions = ['All Projects', ...new Set(mockTasks.map(t => t.project))];

    const getTagClass = (priority) => {
        switch (priority) {
            case 'High': return 'high-tag';
            case 'Urgent': return 'urgent-tag';
            default: return 'low-tag';
        }
    };
    
    const getStatusClass = (status) => {
        switch (status) {
            case 'In Progress': return 'in-progress';
            case 'Completed': return 'completed-status';
            default: return 'open-status';
        }
    };
    
    const handleAddTask = () => setShowAddTaskModal(true);
    const handleFilter = () => setShowFilterModal(true);
    
    const handleTaskFormChange = (e) => {
        const { name, value } = e.target;
        setTaskFormData({ ...taskFormData, [name]: value });
    };
    
    const handleSubmitTask = () => {
        if (taskFormData.title.trim() === '') {
            alert('Task title is required');
            return;
        } 
        
        mockTasks.push({ id: mockTasks.length + 1, ...taskFormData });
        alert('Task added successfully!');
        setShowAddTaskModal(false);
        setTaskFormData({ title: '', project: '', assigned: '', due: '', priority: 'Medium', status: 'Open' });
    };

    const handleFilterChange = (field, value) => {
        setFilterOptions(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="task-management-panel panel">
            <h2 className="panel-title">Task Management</h2>
            
            <div className="search-box">
                <input type="text" placeholder="Search Tasks..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                <span className="search-icon">🔍</span>
            </div>
            
            <div className="action-row">
                <Dropdown>
                    <Dropdown.Toggle variant="outline-secondary" id="filter-dropdown" className="filter-button">
                        <span className="filter-icon">▼</span> Filter
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                        <Dropdown.Header>Priority</Dropdown.Header>
                        <Dropdown.Item onClick={() => handleFilterChange('priority', 'All')}>All</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('priority', 'High')}>High</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('priority', 'Medium')}>Medium</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('priority', 'Low')}>Low</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('priority', 'Urgent')}>Urgent</Dropdown.Item>
                        
                        <Dropdown.Header>Status</Dropdown.Header>
                        <Dropdown.Item onClick={() => handleFilterChange('status', 'All')}>All</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('status', 'Open')}>Open</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('status', 'In Progress')}>In Progress</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('status', 'Completed')}>Completed</Dropdown.Item>
                        
                        <Dropdown.Header>Date Range</Dropdown.Header>
                        <Dropdown.Item onClick={() => handleFilterChange('dateRange', 'All')}>All</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('dateRange', 'Today')}>Today</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('dateRange', 'This Week')}>This Week</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleFilterChange('dateRange', 'This Month')}>This Month</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
                
                <select className="project-select" value={filterProject} onChange={(e) => setFilterProject(e.target.value)}>
                    {projectOptions.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <button className="add-task-button" onClick={handleAddTask}>+ Add Task</button>
            </div>

            <div className="task-list">
                {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                        <div key={task.id} className="task-list-item bordered-task">
                            <p className="task-title">{task.title}</p>
                            <p className="task-subtitle">{task.project}</p>
                            <p className="task-subtitle">Assigned to: {task.assigned}</p>
                            <div className="task-details">
                                <span className="task-due">Due: {task.due}</span>
                                <span className={`task-tag ${getTagClass(task.priority)}`}>{task.priority}</span>
                                <span className={`task-status ${getStatusClass(task.status)}`}>{task.status}</span>
                            </div>
                            <div className="task-actions">
                                <button>✏️</button>
                                <button>🗑️</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="no-tasks">No tasks found for "{searchTerm}" in {filterProject}.</p>
                )}
            </div>

            <Modal show={showAddTaskModal} onHide={() => setShowAddTaskModal(false)} centered>
                <Modal.Header closeButton><Modal.Title>Add New Task</Modal.Title></Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Task Title</Form.Label>
                            <Form.Control type="text" name="title" value={taskFormData.title} onChange={handleTaskFormChange} placeholder="Enter task title" />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Project</Form.Label>
                            <Form.Control type="text" name="project" value={taskFormData.project} onChange={handleTaskFormChange} placeholder="Enter project name" />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Assigned To</Form.Label>
                            <Form.Control type="text" name="assigned" value={taskFormData.assigned} onChange={handleTaskFormChange} placeholder="Enter assignee name" />
                        </Form.Group>
                        <Row className="mb-3">
                            <Col>
                                <Form.Label>Due Date</Form.Label>
                                <Form.Control type="date" name="due" value={taskFormData.due} onChange={handleTaskFormChange} />
                            </Col>
                            <Col>
                                <Form.Label>Priority</Form.Label>
                                <Form.Select name="priority" value={taskFormData.priority} onChange={handleTaskFormChange}>
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                    <option value="Urgent">Urgent</option>
                                </Form.Select>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Status</Form.Label>
                            <Form.Select name="status" value={taskFormData.status} onChange={handleTaskFormChange}>
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </Form.Select>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowAddTaskModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSubmitTask}>Add Task</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

// 2. Middle Section: To Do List
const ToDoList = () => {
    const [activeTab, setActiveTab] = useState('Today'); 
    const [showAddTodoModal, setShowAddTodoModal] = useState(false);
    const [todoFormData, setTodoFormData] = useState({ title: '', project: '', time: '', priority: 'HIGH' });

    const handleTabClick = (tab) => setActiveTab(tab);
    const handleAddNew = () => setShowAddTodoModal(true);
    const handleTodoFormChange = (e) => {
        const { name, value } = e.target;
        setTodoFormData({ ...todoFormData, [name]: value });
    };
    
    const handleSubmitTodo = () => {
        if (todoFormData.title.trim() === '') {
            alert('To-Do title is required');
            return;
        }
        
        mockToDos.push({
            id: mockToDos.length + 1,
            icon: todoFormData.priority === 'HIGH' ? '🚨' : todoFormData.priority === 'MED' ? '🤝' : '👷',
            ...todoFormData
        });
        
        alert('To-Do item added successfully!');
        setShowAddTodoModal(false);
        setTodoFormData({ title: '', project: '', time: '', priority: 'HIGH' });
    };

    return (
        <div className="todo-list-panel panel">
            <div className="todo-header">
                <h2 className="panel-title">To Do List</h2>
                <div className="todo-actions">
                    <span className="view-all">View All</span>
                    <button className="add-new-button" onClick={handleAddNew}>Add New</button>
                </div>
            </div>
            <p className="critical-tasks-text">Critical tasks requiring attention</p>
            
            <div className="search-box small-search">
                <input type="text" placeholder="Search" />
                <span className="search-icon">🔍</span>
            </div>

            <div className="time-tabs">
                <button className={`tab ${activeTab === 'Today' ? 'active-tab' : ''}`} onClick={() => handleTabClick('Today')}>Today</button>
                <button className={`tab ${activeTab === 'Week' ? 'active-tab' : ''}`} onClick={() => handleTabClick('Week')}>Week</button>
            </div>

            <div className="todo-list">
                {mockToDos.map(todo => (
                    <div key={todo.id} className="todo-item">
                        <span className="todo-icon">{todo.icon}</span>
                        <div className="todo-info">
                            <p className="todo-title">{todo.title}</p>
                            <p className="todo-subtitle">{todo.project}</p>
                        </div>
                        <div className="todo-meta">
                            <span className="todo-time">{todo.time}</span>
                            <span className="todo-tag high-tag-small">{todo.priority}</span>
                        </div>
                    </div>
                ))}
            </div>

            <Modal show={showAddTodoModal} onHide={() => setShowAddTodoModal(false)} centered>
                <Modal.Header closeButton><Modal.Title>Add New To-Do Item</Modal.Title></Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>To-Do Title</Form.Label>
                            <Form.Control type="text" name="title" value={todoFormData.title} onChange={handleTodoFormChange} placeholder="Enter to-do title" />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Project</Form.Label>
                            <Form.Control type="text" name="project" value={todoFormData.project} onChange={handleTodoFormChange} placeholder="Enter project name" />
                        </Form.Group>
                        <Row className="mb-3">
                            <Col>
                                <Form.Label>Time</Form.Label>
                                <Form.Control type="time" name="time" value={todoFormData.time} onChange={handleTodoFormChange} />
                            </Col>
                            <Col>
                                <Form.Label>Priority</Form.Label>
                                <Form.Select name="priority" value={todoFormData.priority} onChange={handleTodoFormChange}>
                                    <option value="LOW">Low</option>
                                    <option value="MED">Medium</option>
                                    <option value="HIGH">High</option>
                                </Form.Select>
                            </Col>
                        </Row>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowAddTodoModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSubmitTodo}>Add To-Do</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

// 3. Right Section: Calendar/Schedule
const CalendarWidget = () => {
    const today = new Date();
    const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1)); 

    const isToday = (year, month, day) => (
        year === today.getFullYear() && month === today.getMonth() && day === today.getDate()
    );

    const handlePrevMonth = () => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    const handleNextMonth = () => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    const formatMonthYear = (date) => date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const generateCalendarDays = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay(); 
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const totalSlots = 35; 
        const days = [];

        for (let i = 0; i < firstDayOfMonth; i++) {
            days.push({ day: '', isCurrentMonth: false, isHighlight: false });
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const highlight = isToday(year, month, day); 
            days.push({ day: day, isCurrentMonth: true, isHighlight: highlight });
        }
        
        while (days.length < totalSlots) {
            days.push({ day: '', isCurrentMonth: false, isHighlight: false });
        }

        return days.slice(0, totalSlots);
    };

    const days = generateCalendarDays(currentDate);

    return (
        <div className="calendar-panel panel">
            <div className="calendar-header">
                <span className="calendar-icon">📅</span>
                <span className="month-year">{formatMonthYear(currentDate)}</span>
                <span className="schedule-overview">Project schedule overview</span>
                <div className="nav-arrows">
                    <span className="arrow" onClick={handlePrevMonth}>{'<'}</span>
                    <span className="arrow" onClick={handleNextMonth}>{'>'}</span>
                </div>
            </div>
            
            <div className="calendar-grid">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="day-name">{day}</div>
                ))}
                {days.map((day, index) => (
                    <div 
                        key={index} 
                        className={`day-number ${day.isHighlight ? 'highlight-day' : ''} ${day.isCurrentMonth ? '' : 'outside-month'}`}
                    >
                        {day.day}
                    </div>
                ))}
            </div>
        </div>
    );
};

// 4. New Section: Gantt Chart Widget
const GanttChartWidget = () => {
    const [activeView, setActiveView] = useState('Day');
    const [ganttTasks, setGanttTasks] = useState(initialMockGanttData); 

    const handleAddTask = () => {
        const taskTitle = prompt("Please Add a New Task:");
        
        if (taskTitle && taskTitle.trim() !== "") {
            const newTask = {
                title: taskTitle.trim(),
                status: "New Task • 1 day",
                assigned: "Unassigned",
                color: "#ffc107",
                dot: '•'
            };

            setGanttTasks(prevTasks => [...prevTasks, newTask]);
            alert(`Task '${taskTitle.trim()}' added successfully.`);
        } else if (taskTitle !== null) {
            alert("Task name cannot be empty.");
        }
    };

    const getGanttBarStyle = (index, color) => {
        let left, width;
        const totalInitial = initialMockGanttData.length;
        
        if (index < totalInitial) {
            switch(index) {
                case 0: left = '15%'; width = '10%'; break;
                case 1: left = '25%'; width = '3%'; break;
                case 2: left = '35%'; width = '10%'; break;
                case 3: left = '50%'; width = '12%'; break;
                case 4: left = '55%'; width = '18%'; break;
                case 5: left = '70%'; width = '20%'; break;
                case 6: left = '85%'; width = '10%'; break;
                default: left = '5%'; width = '5%';
            }
        } else {
             left = `${5 + (index - totalInitial) * 5}%`;
            width = '15%'; 
            color = '#ffc107'; 
        }
        
        const isDiamond = index === 6;
        
        return {
            backgroundColor: isDiamond ? '#f44336' : color,
            left: left,
            width: width,
            borderRadius: isDiamond ? '0' : '4px',
            transform: isDiamond ? 'rotate(45deg) skew(7deg, 7deg)' : 'none', 
            height: isDiamond ? '18px' : '10px',
            margin: isDiamond ? '4px 0 0 0' : '8px 0',
            position: 'absolute',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            zIndex: isDiamond ? 20 : 10
        };
    };

    return (
        <div className="gantt-chart-panel panel">
            <div className="gantt-header">
                <div className="gantt-tabs">
                    {['Day', 'Week', 'Month'].map(tab => (
                        <button 
                            key={tab} 
                            className={`gantt-tab ${activeView === tab ? 'active-gantt-tab' : ''}`}
                            onClick={() => setActiveView(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <div className="gantt-title-tasks" onClick={handleAddTask}>
                    Tasks <span className="add-task-icon">+</span>
                </div>
            </div>

            <div className="gantt-timeline-header">
                <div className="gantt-timeline-dates">
                    {['March 2025', 'April 2025', 'May 2025', 'June 2025', 'July 2025', 'August 2025', 'September 2025'].map(month => (
                        <span key={month} className="gantt-month">{month}</span>
                    ))}
                </div>
            </div>

            <div className="gantt-body">
                <div className="gantt-task-list">
                    {ganttTasks.map((task, index) => (
                        <div key={index} className="gantt-task-item">
                            <span className="gantt-task-dot" style={{ backgroundColor: task.color }}>{task.dot}</span>
                            <div className="gantt-task-info">
                                <p className="gantt-task-title">{task.title}</p>
                                <p className="gantt-task-status">{task.status}</p>
                            </div>
                            <span className="gantt-task-assigned">{task.assigned}</span>
                        </div>
                    ))}
                </div>
                
                <div className="gantt-timeline-bars">
                    <div className="gantt-day-numbers">
                        {Array.from({ length: 21 }, (_, i) => 10 + i).map(day => (
                            <span key={day} className="gantt-day-num">{day}</span>
                        ))}
                    </div>
                    <div className="gantt-bars-container">
                        <div className="critical-path-line"></div> 
                        
                        {ganttTasks.map((task, index) => (
                            <div key={index} className="gantt-bar-row">
                                <div className="gantt-bar" style={getGanttBarStyle(index, task.color)}></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="gantt-footer">
                <div className="gantt-progress-bar-container">
                    <div className="gantt-progress-bar-fill" style={{ width: '25%' }}></div>
                </div>
                <span className="gantt-progress-text">Project Progress: **25%**</span>
                <span className="gantt-timeline-text">Timeline: Mar 1 - July 30, 2025</span>
                <span className="gantt-legend-item critical-path-legend">Critical Path</span>
                <div className="gantt-legend-status">
                    <span className="gantt-legend-item completed-legend">Completed (3)</span>
                    <span className="gantt-legend-item in-progress-legend">In Progress (5)</span>
                    <span className="gantt-legend-item at-risk-legend">At Risk (2)</span>
                    <span className="gantt-legend-item not-started-legend">Not Started (15)</span>
                </div>
            </div>
        </div>
    );
};

// --- New Components: Client Info and AI Insights ---

// Helper component for information cards
const InfoCard = ({ title, value, status, icon, iconColor, statusColor, actionText, onAction }) => {
    const getStatusClass = (status) => {
        if (!status) return '';
        const lowerStatus = status.toLowerCase();
        if (lowerStatus === 'high' || lowerStatus === 'urgent') return 'high-tag';
        if (lowerStatus === 'medium') return 'medium-tag';
        if (lowerStatus === 'new') return 'new-tag';
        return '';
    };

    const statusClass = getStatusClass(status);

    const rgb = iconColor && iconColor.startsWith('#') ? hexToRgb(iconColor) : iconColor;
    const iconContainerStyle = iconColor ? { backgroundColor: `rgba(${rgb}, 0.1)` } : {};
    const iconStyle = iconColor ? { color: iconColor } : {};
    
    if (!icon) {
        return <div className="info-box simple-card">{title}</div>;
    }

    return (
        <div className="ai-insight-card">
            <div className="insight-icon-group">
                <div className="icon-wrapper-bg" style={iconContainerStyle}> 
                    <span className="icon-display" style={iconStyle}>{icon}</span>
                </div>
                <span className={`insight-status-tag ${statusClass}`}>{status}</span>
            </div>
            <div className="insight-details">{value}</div>
            {actionText && (
                <button className="insight-action-button" onClick={onAction}>{actionText}</button>
            )}
        </div>
    );
};

// 5. New Section: Client Information
const ClientInfoSection = () => {
    const [showViewAllModal, setShowViewAllModal] = useState(false);
    const clientInfoCards = [
        { title: "Sales Deposit", value: "$125,000" },
        { title: "Client Name", value: "Johnson Construction" },
        { title: "Procurement", value: "Active" },
        { title: "Project Status", value: "In Progress" },
        { title: "Budget Used", value: "65%" },
        { title: "Next Milestone", value: "Foundation" },
    ];

    return (
        <div className="client-info-panel panel">
            <div className="panel-header-row">
                <h2 className="panel-title-with-icon">
                    <span className="panel-icon-bg">💡</span> Client Information
                </h2>
                <span className="view-all" onClick={() => setShowViewAllModal(true)}>View All</span>
            </div>
            
            <div className="client-info-cards-grid">
                {clientInfoCards.map((card, index) => (
                    <InfoCard key={index} title={card.title} value={card.value} />
                ))}
            </div>

            <Modal show={showViewAllModal} onHide={() => setShowViewAllModal(false)} centered size="lg">
                <Modal.Header closeButton><Modal.Title>All Client Information</Modal.Title></Modal.Header>
                <Modal.Body>
                    <div className="row">
                        {clientInfoCards.map((card, index) => (
                            <div key={index} className="col-md-6 mb-3">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="card-title">{card.title}</h5>
                                        <p className="card-text">{card.value}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowViewAllModal(false)}>Close</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

// 6. New Section: AI Insights & Recommendations
const AIInsightsSection = () => {
    const [showModal, setShowModal] = useState(false);
    const [showViewAllModal, setShowViewAllModal] = useState(false);
    const [selectedInsight, setSelectedInsight] = useState(null);

    const handleAction = (insight) => {
        setSelectedInsight(insight);
        setShowModal(true);
    };

    const aiInsightCards = [
        { 
            icon: '⚠️', 
            status: 'HIGH', 
            iconColor: '#ff7b63',
            value: 'Quality Risk. Weather conditions may impact concrete', 
            actionText: 'View Details',
            details: 'Weather forecasts indicate potential rain in the next 48 hours which may affect concrete pouring for Johnson project. Consider rescheduling or implementing protective measures.'
        },
        { 
            icon: '💰', 
            status: 'MEDIUM', 
            iconColor: '#4caf50',
            value: '$245K in client deposits expected', 
            actionText: 'Process',
            details: 'Three clients have indicated they will be making deposits totaling $245,000 by the end of this week. Ensure proper tracking and allocation to respective projects.'
        },
        { 
            icon: '📄', 
            status: 'NEW', 
            iconColor: '#4a86e8',
            value: '3 permit applications require', 
            actionText: 'Review',
            details: 'Building permit applications for Smith, Williams, and Davis projects require review before submission to the municipal office by Friday.'
        },
    ];

    const handleCompleteAction = () => {
        alert(`${selectedInsight?.actionText} completed successfully!`);
        setShowModal(false);
    };

    return (
        <div className="ai-insights-panel panel">
            <div className="panel-header-row">
                <h2 className="panel-title-with-icon">
                    <span className="panel-icon-bg">💡</span> AI Insights & Recommendations
                </h2>
                <span className="view-all" onClick={() => setShowViewAllModal(true)}>View All</span>
            </div>
            
            <div className="ai-insights-cards-grid">
                {aiInsightCards.map((insight, index) => (
                    <InfoCard 
                        key={index}
                        icon={insight.icon}
                        status={insight.status}
                        iconColor={insight.iconColor}
                        value={insight.value}
                        actionText={insight.actionText}
                        onAction={() => handleAction(insight)}
                    />
                ))}
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton><Modal.Title>{selectedInsight?.status} Priority Alert</Modal.Title></Modal.Header>
                <Modal.Body>
                    {selectedInsight && (
                        <>
                            <div className="d-flex align-items-center mb-3">
                                <span className="me-2" style={{ fontSize: '24px' }}>{selectedInsight.icon}</span>
                                <h5 className="mb-0">{selectedInsight.status} Priority</h5>
                            </div>
                            <p className="mb-3">{selectedInsight.value}</p>
                            <p>{selectedInsight.details}</p>
                        </>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
                    <Button variant="primary" onClick={handleCompleteAction}>{selectedInsight?.actionText}</Button>
                </Modal.Footer>
            </Modal>

            <Modal show={showViewAllModal} onHide={() => setShowViewAllModal(false)} centered size="lg">
                <Modal.Header closeButton><Modal.Title>All AI Insights & Recommendations</Modal.Title></Modal.Header>
                <Modal.Body>
                    <div className="row">
                        {aiInsightCards.map((insight, index) => (
                            <div key={index} className="col-md-6 mb-3">
                                <div className="card">
                                    <div className="card-body">
                                        <div className="d-flex align-items-center mb-2">
                                            <span className="me-2" style={{ fontSize: '24px' }}>{insight.icon}</span>
                                            <h5 className="mb-0">{insight.status} Priority</h5>
                                        </div>
                                        <p className="mb-2">{insight.value}</p>
                                        <p>{insight.details}</p>
                                        <Button 
                                            variant="primary" 
                                            size="sm"
                                            onClick={() => {
                                                setSelectedInsight(insight);
                                                setShowViewAllModal(false);
                                                setShowModal(true);
                                            }}
                                        >
                                            {insight.actionText}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowViewAllModal(false)}>Close</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

// --- MAIN ProjectManager Component ---
const ProjectManager = () => {
  const [showProjectMenu, setShowProjectMenu] = useState(false);
  
  return (
    <div className="project-dashboard-container">
      {/* 1. Header Bar - Updated with new style */}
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
        onClick={() => setShowProjectMenu(!showProjectMenu)}
        >
          <MdOutlineArrowForward style={{ fontSize: '16px', color: '#757575' }} />
        </div>
      </div>

      {/* Project Menu Dropdown */}
      {showProjectMenu && (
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

      {/* 2. Statistics Cards Grid (First Row) */}
      <div className="stats-grid">
        <StatCard icon="📋" label="Active To-Dos" value="23" iconColor="#4a86e8" />
        <StatCard icon="📜" label="Pending RFIs" value="8" iconColor="#ff7b63" />
        <StatCard icon="📅" label="Today's Task" value="12" iconColor="#4caf50" />
        <StatCard icon="✅" label="Completed" value="45" iconColor="#00c853" />
        <StatCard icon="⏱️" label="Milestones" value="5" iconColor="#9c27b0" />
        <StatCard icon="👥" label="Team Members" value="15" iconColor="#607d8b" />
      </div>

      {/* 3. Three-Column Content Section (Second Row) */}
      <div className="content-grid-3-col">
          <TaskManagement />
          <ToDoList />
          <CalendarWidget />
      </div>
      
   
      <GanttChartWidget />
      <ClientInfoSection />
 <AIInsightsSection />

    </div>
  );
}

export default ProjectManager;