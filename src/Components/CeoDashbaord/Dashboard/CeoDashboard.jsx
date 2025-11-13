import React, { useState } from 'react';

const CeoDashboard = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 8, 1)); // September 2025
  const [ganttView, setGanttView] = useState('Month');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAddTodoModal, setShowAddTodoModal] = useState(false);
  const [showViewAllTodosModal, setShowViewAllTodosModal] = useState(false);
  const [showClientInfoModal, setShowClientInfoModal] = useState(false);
  const [showViewAllInsightsModal, setShowViewAllInsightsModal] = useState(false);
  const [showInsightDetailModal, setShowInsightDetailModal] = useState(false);
  const [showTodayTodosModal, setShowTodayTodosModal] = useState(false);
  const [showWeekTodosModal, setShowWeekTodosModal] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(null);
  
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  
  // Focus states for form inputs
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [titleFocused, setTitleFocused] = useState(false);
  const [timeFocused, setTimeFocused] = useState(false);
  const [descriptionFocused, setDescriptionFocused] = useState(false);
  const [assigneeFocused, setAssigneeFocused] = useState(false);
  const [priorityFocused, setPriorityFocused] = useState(false);
  
  // Hover states for buttons
  const [loginHovered, setLoginHovered] = useState(false);
  const [addTaskHovered, setAddTaskHovered] = useState(false);
  
  // ADDED: todos state (initialized from your todoList)
  const initialTodoList = [
    { 
      id: 1,
      title: 'Foundation Inspection', 
      time: '10:32 AM', 
      description: 'Scheduled inspection of Sunview project site A', 
      assignee: 'John Davis',
      priority: 'HIGH',
      avatar: 'JD',
      avatarColor: '#3498DB'
    },
    { 
      id: 2,
      title: 'Material Delivery', 
      time: '9:15 AM', 
      description: 'Lumber shipment arrival for Aspen Living project', 
      assignee: 'Sarah Mitchell',
      priority: 'HIGH',
      avatar: 'SM',
      avatarColor: '#2ECC71'
    }
  ];
  const [todos, setTodos] = useState(initialTodoList);

  // ADDED: newTodo state for add form
  const [newTodo, setNewTodo] = useState({
    title: '',
    time: '',
    description: '',
    assignee: '',
    priority: 'MEDIUM'
  });

  const statsData = [
    { title: 'Total Users', value: '12', icon: '👥', bgColor: '#E8F4FD', iconColor: '#4A90E2' },
    { title: 'Active Projects', value: '8', icon: '📋', bgColor: '#F3E8FF', iconColor: '#9B59B6' },
    { title: 'Growth', value: '18.5%', icon: '🚀', bgColor: '#E8FDF5', iconColor: '#2ECC71' },
    { title: 'Completed Task', value: '45', icon: '💰', bgColor: '#E8F9F9', iconColor: '#16A085' },
    { title: 'Deadlines', value: '3', icon: '✓', bgColor: '#2D2D2D', iconColor: '#FFFFFF' }
  ];

  const recentJobs = [
    { name: 'Project 1', progress: 87, color: '#2ECC71' },
    { name: 'Project 2', progress: 100, color: '#3498DB' },
    { name: 'Project 3', progress: 75, color: '#9B59B6' },
    { name: 'Project 4', progress: 75, color: '#F1C40F' }
  ];

  const ganttTasks = [
    { 
      id: 1, 
      name: 'Planning Phase', 
      details: '5 tasks • 2 weeks',
      assignee: 'Sarah Johnson',
      startDate: '2025-03-10', 
      endDate: '2025-03-25', 
      status: 'Completed',
      color: '#3498DB'
    },
    { 
      id: 2, 
      name: 'Requirements Gathering', 
      details: 'Completed',
      assignee: 'Mike Chen',
      startDate: '2025-03-20', 
      endDate: '2025-04-10', 
      status: 'Completed',
      color: '#2ECC71'
    },
    { 
      id: 3, 
      name: 'User Research', 
      details: 'In Progress',
      assignee: 'Emma Wilson',
      startDate: '2025-04-05', 
      endDate: '2025-05-01', 
      status: 'In Progress',
      color: '#3498DB'
    },
    { 
      id: 4, 
      name: 'Competitive Analysis', 
      details: 'At Risk',
      assignee: 'David Park',
      startDate: '2025-05-01', 
      endDate: '2025-06-05', 
      status: 'At Risk',
      color: '#E67E22'
    },
    { 
      id: 5, 
      name: 'Design Phase', 
      details: '8 tasks • 3 weeks',
      assignee: 'Lisa Rodriguez',
      startDate: '2025-05-25', 
      endDate: '2025-07-15', 
      status: 'In Progress',
      color: '#9B59B6'
    },
    { 
      id: 6, 
      name: 'Wireframing', 
      details: 'Not Started',
      assignee: 'Alex Turner',
      startDate: '2025-07-01', 
      endDate: '2025-07-25', 
      status: 'Not Started',
      color: '#95A5A6'
    },
    { 
      id: 7, 
      name: 'Visual Design', 
      details: 'Not Started',
      assignee: 'Sophie Kim',
      startDate: '2025-07-20', 
      endDate: '2025-08-15', 
      status: 'Not Started',
      color: '#95A5A6'
    }
  ];

  const aiInsights = [
    {
      title: 'Quality Risk',
      description: 'Weather conditions may impact concrete',
      priority: 'HIGH',
      type: 'risk',
      icon: '⚠️'
    },
    {
      title: 'Deposits',
      description: '$245k in client deposits expected',
      priority: 'MEDIUM',
      type: 'financial',
      icon: '💰'
    },
    {
      title: 'Documents',
      description: '3 permit applications require',
      priority: 'NEW',
      type: 'docs',
      icon: '📄'
    }
  ];

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    
    const days = [];
    
    for (let i = 0; i < firstDayOfMonth; i++) {
      const prevMonthDays = getDaysInMonth(year, month - 1);
      days.push(
        <div key={`empty-${i}`} style={styles.calendarDay}>
          <span style={{...styles.dayNumber, color: '#CBD5E0'}}>{prevMonthDays - firstDayOfMonth + i + 1}</span>
        </div>
      );
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const isHighlighted = day === 23;
      days.push(
        <div key={`day-${day}`} style={{
          ...styles.calendarDay,
          ...(isHighlighted ? styles.highlightedDay : {})
        }}>
          <span style={styles.dayNumber}>{day}</span>
        </div>
      );
    }
    
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push(
        <div key={`next-${i}`} style={styles.calendarDay}>
          <span style={{...styles.dayNumber, color: '#CBD5E0'}}>{i}</span>
        </div>
      );
    }
    
    return days;
  };

  const renderGanttTimeline = () => {
    const months = ['March 2025', 'April 2025', 'May 2025', 'June 2025', 'July 2025', 'August 2025', 'September 2025'];
    
    return (
      <div style={styles.ganttTimeline}>
        {months.map((month, index) => (
          <div key={index} style={styles.ganttMonth}>
            {month}
          </div>
        ))}
      </div>
    );
  };

  const renderGanttTasks = () => {
    return (
      <div style={styles.ganttTasksContainer}>
        {ganttTasks.map(task => {
          const startDate = new Date(task.startDate);
          const endDate = new Date(task.endDate);
          const startMonth = startDate.getMonth();
          const endMonth = endDate.getMonth();
          
          // Keep original calc (approximate layout)
          const left = ((startMonth - 2) * 100 / 7) + ((startDate.getDate() - 1) * 100 / (7 * 30));
          const width = ((endMonth - startMonth) * 100 / 7) + ((endDate.getDate() - startDate.getDate()) * 100 / (7 * 30));
          
          return (
            <div key={task.id} style={styles.ganttTaskRow}>
              <div style={styles.ganttTaskInfo}>
                <div style={styles.taskCheckbox}>
                  <input type="checkbox" checked={task.status === 'Completed'} readOnly />
                </div>
                <div style={styles.taskDetails}>
                  <div style={styles.taskName}>{task.name}</div>
                  <div style={styles.taskMeta}>{task.details}</div>
                </div>
                <div style={styles.taskAssignee}>{task.assignee}</div>
              </div>
              <div style={styles.ganttTaskTimeline}>
                <div 
                  style={{ 
                    ...styles.ganttTaskBar,
                    left: `${left}%`, 
                    width: `${width}%`,
                    backgroundColor: task.color
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // ADDED / FIXED: handleAddTodo (now uses defined states)
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodo.title || newTodo.title.trim() === '') return;

    const id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
    const priorityColorMap = { 'HIGH': 'danger', 'MEDIUM': 'warning', 'LOW': 'primary' };
    const priorityColor = priorityColorMap[newTodo.priority] || 'secondary';

    const todoToAdd = {
      id,
      title: newTodo.title,
      time: newTodo.time || '12:00 PM',
      description: newTodo.description,
      assignee: newTodo.assignee || 'Unassigned',
      avatar: newTodo.assignee ?
        newTodo.assignee.split(' ').map(n => n[0]).join('').toUpperCase() :
        'UA',
      avatarColor: '#6c757d',
      priority: newTodo.priority,
      priorityColor,
      icon: '🗒️', // replaced undefined faTasks with emoji to avoid import
      iconBgColor: '#f5f5f5',
      iconColor: 'text-secondary'
    };

    setTodos([...todos, todoToAdd]);
    setNewTodo({ title: '', time: '', description: '', assignee: '', priority: 'MEDIUM' });
    setShowAddTodoModal(false);
  };

  // ADDED: simple placeholder login submit handler (prevent default, close modal)
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // placeholder - replace with real auth logic as needed
    console.log('Login submit', loginData);
    setShowLoginModal(false);
  };

  // styles (kept same, removed duplicate backgroundColor key in header)
  const styles = {
    container: {
      backgroundColor: '#F7F9FC',
      minHeight: '100vh',
      padding: '24px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      padding: '16px 24px',
      borderRadius: '12px',
      backgroundColor: '#FFF8E6',
      border: '1px solid #FFE4B5'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logoIcon: {
      width: '40px',
      height: '40px',
      backgroundColor: '#8B5CF6',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '20px',
      fontWeight: 'bold'
    },
    logoText: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#1A202C'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '24px'
    },
    statCard: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    statIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px'
    },
    statContent: {
      flex: 1
    },
    statTitle: {
      fontSize: '13px',
      color: '#718096',
      marginBottom: '4px',
      fontWeight: '500'
    },
    statValue: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1A202C'
    },
    mainGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '24px',
      marginBottom: '24px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px'
    },
    cardTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1A202C',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    cardSubtitle: {
      fontSize: '13px',
      color: '#718096',
      marginTop: '4px'
    },
    jobItem: {
      marginBottom: '20px'
    },
    jobHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '8px'
    },
    jobName: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#1A202C',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    jobIcon: {
      width: '20px',
      height: '20px',
      borderRadius: '4px',
      display: 'inline-block'
    },
    jobPercentage: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1A202C'
    },
    progressBar: {
      height: '8px',
      backgroundColor: '#E2E8F0',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    progressFill: {
      height: '100%',
      borderRadius: '4px',
      transition: 'width 0.3s ease'
    },
    todoItem: {
      padding: '16px',
      backgroundColor: '#FFFBEB',
      borderRadius: '8px',
      marginBottom: '12px',
      border: '1px solid #FEF3C7'
    },
    todoHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'start',
      marginBottom: '8px'
    },
    todoTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1A202C',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    todoIcon: {
      fontSize: '18px'
    },
    priorityBadge: {
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '600',
      backgroundColor: '#FEE2E2',
      color: '#DC2626'
    },
    todoTime: {
      fontSize: '12px',
      color: '#718096',
      marginBottom: '8px'
    },
    todoDescription: {
      fontSize: '13px',
      color: '#4A5568',
      marginBottom: '12px'
    },
    todoFooter: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    avatar: {
      width: '28px',
      height: '28px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '11px',
      fontWeight: '600'
    },
    assigneeName: {
      fontSize: '13px',
      color: '#4A5568'
    },
    calendarContainer: {
      marginTop: '16px'
    },
    calendarHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px'
    },
    calendarNav: {
      display: 'flex',
      gap: '8px'
    },
    navButton: {
      width: '32px',
      height: '32px',
      border: '1px solid #E2E8F0',
      borderRadius: '6px',
      backgroundColor: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      color: '#4A5568',
      transition: 'all 0.2s',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
    },
    weekDays: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '4px',
      marginBottom: '8px'
    },
    weekDay: {
      textAlign: 'center',
      fontSize: '12px',
      color: '#718096',
      fontWeight: '600',
      padding: '8px 0'
    },
    calendarGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '4px'
    },
    calendarDay: {
      aspectRatio: '1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    dayNumber: {
      fontSize: '13px',
      fontWeight: '500',
      color: '#1A202C'
    },
    highlightedDay: {
      backgroundColor: '#8B5CF6'
    },
    ganttSection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      marginBottom: '24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    ganttHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px'
    },
    viewToggle: {
      display: 'flex',
      gap: '4px',
      backgroundColor: '#F7F9FC',
      padding: '4px',
      borderRadius: '8px'
    },
    viewButton: {
      padding: '8px 16px',
      border: 'none',
      borderRadius: '6px',
      backgroundColor: 'transparent',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: '500',
      color: '#718096',
      transition: 'all 0.2s'
    },
    activeViewButton: {
      backgroundColor: 'white',
      color: '#1A202C',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    ganttTimeline: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      borderBottom: '1px solid #E2E8F0',
      marginBottom: '16px',
      paddingBottom: '12px'
    },
    ganttMonth: {
      fontSize: '12px',
      fontWeight: '600',
      color: '#718096',
      textAlign: 'center'
    },
    ganttTasksContainer: {
      marginTop: '16px'
    },
    ganttTaskRow: {
      display: 'grid',
      gridTemplateColumns: '300px 1fr',
      gap: '16px',
      marginBottom: '16px',
      alignItems: 'center'
    },
    ganttTaskInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    taskCheckbox: {
      width: '18px',
      height: '18px'
    },
    taskDetails: {
      flex: 1
    },
    taskName: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1A202C'
    },
    taskMeta: {
      fontSize: '12px',
      color: '#718096',
      marginTop: '2px'
    },
    taskAssignee: {
      fontSize: '12px',
      color: '#718096'
    },
    ganttTaskTimeline: {
      position: 'relative',
      height: '32px',
      backgroundColor: '#F7F9FC',
      borderRadius: '6px'
    },
    ganttTaskBar: {
      position: 'absolute',
      height: '24px',
      top: '4px',
      borderRadius: '4px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    bottomGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: '24px'
    },
    insightItem: {
      display: 'flex',
      gap: '16px',
      padding: '16px',
      backgroundColor: '#F7F9FC',
      borderRadius: '8px',
      marginBottom: '12px',
      alignItems: 'start'
    },
    insightIcon: {
      fontSize: '24px'
    },
    insightContent: {
      flex: 1
    },
    insightHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '4px'
    },
    insightTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1A202C'
    },
    insightBadge: {
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '10px',
      fontWeight: '600'
    },
    insightDescription: {
      fontSize: '13px',
      color: '#4A5568'
    },
    button: {
      padding: '8px 16px',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
    },
    primaryButton: {
      backgroundColor: '#FCD34D',
      color: '#1A202C'
    },
    secondaryButton: {
      backgroundColor: 'transparent',
      color: '#718096',
      border: '1px solid #E2E8F0'
    },
    linkButton: {
      backgroundColor: 'transparent',
      color: '#3498DB',
      padding: '6px 12px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      border: 'none',
      textDecoration: 'none',
      display: 'inline-block'
    },
    // Modal styles - FIXED Z-INDEX AND POSITIONING
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999, // Increased z-index to ensure it's on top
      overflow: 'auto' // Added to handle content overflow
    },
    modalContent: {
      backgroundColor: 'white',
      borderRadius: '12px',
      width: '450px',
      maxWidth: '90%',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      position: 'relative', // Added to ensure proper positioning
      margin: '20px 0', // Added margin for better visibility on small screens
      // Responsive height based on viewport
      maxHeight: '90vh' // Maximum height is 90% of viewport height
    },
    modalHeader: {
      padding: '24px',
      borderBottom: '1px solid #E2E8F0',
      backgroundColor: '#8B5CF6',
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative', // Added for proper positioning
      zIndex: 10 // Added to ensure close button is clickable
    },
    modalTitle: {
      fontSize: '20px',
      fontWeight: '600',
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    modalBody: {
      padding: '24px',
      backgroundColor: 'white',
      // Responsive height based on viewport
      maxHeight: 'calc(90vh - 140px)', // Account for header and footer
      overflowY: 'auto' // Make body scrollable if content is too long
    },
    modalFooter: {
      padding: '16px 24px',
      borderTop: '1px solid #E2E8F0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: 'white'
    },
    formGroup: {
      marginBottom: '20px'
    },
    formLabel: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '500',
      color: '#4A5568',
      marginBottom: '8px'
    },
    formInput: {
      width: '100%',
      padding: '12px',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      fontSize: '14px',
      transition: 'border-color 0.2s',
      backgroundColor: 'white'
    },
    formInputFocus: {
      borderColor: '#8B5CF6',
      outline: 'none',
      boxShadow: '0 0 0 3px rgba(139, 92, 246, 0.1)'
    },
    displayField: {
      padding: '12px',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      fontSize: '14px',
      backgroundColor: '#F7F9FC',
      color: '#1A202C'
    },
    loginButton: {
      backgroundColor: '#8B5CF6',
      color: 'white',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      width: '100%',
      boxShadow: '0 2px 4px rgba(139, 92, 246, 0.2)'
    },
    loginButtonHover: {
      backgroundColor: '#7C3AED'
    },
    closeButton: {
      backgroundColor: 'white',
      color: '#718096',
      padding: '8px 16px',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    forgotPassword: {
      color: '#8B5CF6',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      textDecoration: 'none'
    },
    socialLogin: {
      display: 'flex',
      gap: '12px',
      marginTop: '20px'
    },
    socialButton: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      padding: '10px',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      backgroundColor: 'white',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      color: '#4A5568',
      transition: 'all 0.2s',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
    },
    filterButton: {
      flex: 1,
      padding: '10px',
      border: '1px solid #FCD34D',
      borderRadius: '8px',
      backgroundColor: 'white',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    activeFilterButton: {
      backgroundColor: '#FFFBEB',
      borderColor: '#FCD34D'
    },
    actionButton: {
      padding: '8px 16px',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap'
    },
    closeButtonIcon: {
      backgroundColor: 'transparent',
      border: 'none',
      color: 'white',
      fontSize: '18px',
      cursor: 'pointer',
      padding: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10 // Added to ensure it's clickable
    },
    pageHeader: {
      backgroundColor: '#8B5CF6',
      color: 'white',
      padding: '20px',
      borderRadius: '12px 12px 0 0',
      marginBottom: '20px'
    },
    pageTitle: {
      fontSize: '24px',
      fontWeight: '600',
      margin: 0
    },
    pageSubtitle: {
      fontSize: '14px',
      opacity: 0.9,
      marginTop: '4px'
    },
    taskCard: {
      backgroundColor: '#F7F9FC',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '12px',
      border: '1px solid #E2E8F0'
    },
    taskCardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px'
    },
    taskCardTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1A202C'
    },
    taskCardMeta: {
      fontSize: '12px',
      color: '#718096'
    },
    taskStats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px',
      marginBottom: '20px'
    },
    taskStatCard: {
      backgroundColor: 'white',
      padding: '16px',
      borderRadius: '8px',
      textAlign: 'center',
      border: '1px solid #E2E8F0'
    },
    taskStatValue: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1A202C',
      marginBottom: '4px'
    },
    taskStatLabel: {
      fontSize: '12px',
      color: '#718096'
    },
    // Responsive styles for different screen sizes
    '@media (max-width: 1200px)': {
      mainGrid: {
        gridTemplateColumns: 'repeat(2, 1fr)',
      },
      bottomGrid: {
        gridTemplateColumns: '1fr',
      },
      ganttTaskRow: {
        gridTemplateColumns: '250px 1fr',
      }
    },
    '@media (max-width: 768px)': {
      container: {
        padding: '16px',
      },
      statsGrid: {
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px',
      },
      mainGrid: {
        gridTemplateColumns: '1fr',
        gap: '16px',
      },
      modalContent: {
        width: '95%',
        margin: '10px 0',
        maxHeight: '95vh',
      },
      modalBody: {
        maxHeight: 'calc(95vh - 140px)',
      },
      ganttTaskRow: {
        gridTemplateColumns: '1fr',
        gap: '8px',
      },
      ganttTaskInfo: {
        marginBottom: '8px',
      },
      ganttTaskTimeline: {
        height: '24px',
      }
    },
    '@media (max-width: 480px)': {
      container: {
        padding: '12px',
      },
      statsGrid: {
        gridTemplateColumns: '1fr',
      },
      header: {
        padding: '12px 16px',
      },
      card: {
        padding: '16px',
      },
      modalContent: {
        width: '98%',
        margin: '5px 0',
        maxHeight: '98vh',
      },
      modalBody: {
        maxHeight: 'calc(98vh - 140px)',
      },
      modalHeader: {
        padding: '16px',
      },
      modalTitle: {
        fontSize: '18px',
      },
      formGroup: {
        marginBottom: '16px',
      }
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>📊</div>
          <div style={styles.logoText}>CEO</div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        {statsData.map((stat, index) => (
          <div key={index} style={styles.statCard}>
            <div style={{
              ...styles.statIcon,
              backgroundColor: stat.bgColor,
              color: stat.iconColor
            }}>
              {stat.icon}
            </div>
            <div style={styles.statContent}>
              <div style={styles.statTitle}>{stat.title}</div>
              <div style={styles.statValue}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div style={styles.mainGrid}>
        {/* Recent Jobs */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div>
              <div style={styles.cardTitle}>
                <span>⏱️</span> Recent Jobs
              </div>
              <div style={styles.cardSubtitle}>Track project progress</div>
            </div>
            <span style={{fontSize: '13px', color: '#718096'}}>Apr 25</span>
          </div>
          <div>
            {recentJobs.map((job, index) => (
              <div key={index} style={styles.jobItem}>
                <div style={styles.jobHeader}>
                  <div style={styles.jobName}>
                    <span style={{...styles.jobIcon, backgroundColor: job.color}}></span>
                    {job.name}
                  </div>
                  <div style={styles.jobPercentage}>{job.progress}%</div>
                </div>
                <div style={styles.progressBar}>
                  <div style={{
                    ...styles.progressFill,
                    width: `${job.progress}%`,
                    backgroundColor: job.color
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* To-Do List */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div>
              <div style={styles.cardTitle}>
                <span>🏠</span> To Do List
              </div>
              <div style={styles.cardSubtitle}>Critical tasks requiring attention</div>
            </div>
            <div style={{display: 'flex', gap: '8px'}}>
              <button 
                style={{...styles.button, ...styles.secondaryButton}}
                onClick={() => setShowViewAllTodosModal(true)}
              >
                View All
              </button>
              <button 
                style={{...styles.button, ...styles.primaryButton}}
                onClick={() => setShowAddTodoModal(true)}
              >
                Add New
              </button>
            </div>
          </div>
          <div style={{marginBottom: '16px'}}>
            <input 
              type="text" 
              placeholder="🔍 Search" 
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
          </div>
          <div style={{display: 'flex', gap: '8px', marginBottom: '16px'}}>
            <button 
              style={{
                ...styles.filterButton,
                ...styles.activeFilterButton
              }}
              onClick={() => setShowTodayTodosModal(true)}
            >
              Today
            </button>
            <button 
              style={styles.filterButton}
              onClick={() => setShowWeekTodosModal(true)}
            >
              Week
            </button>
          </div>
          <div>
            {todos.map((todo, index) => (
              <div key={index} style={styles.todoItem}>
                <div style={styles.todoHeader}>
                  <div style={styles.todoTitle}>
                    <span style={styles.todoIcon}>🏢</span>
                    {todo.title}
                  </div>
                  <div style={styles.priorityBadge}>{todo.priority}</div>
                </div>
                <div style={styles.todoTime}>{todo.time}</div>
                <div style={styles.todoDescription}>{todo.description}</div>
                <div style={styles.todoFooter}>
                  <div style={{
                    ...styles.avatar,
                    backgroundColor: todo.avatarColor || '#6c757d'
                  }}>{todo.avatar}</div>
                  <div style={styles.assigneeName}>{todo.assignee}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div style={styles.card}>
          <div>
            <div style={styles.cardTitle}>
              <span>📅</span> September 2025
            </div>
            <div style={styles.cardSubtitle}>Project schedule overview</div>
          </div>
          <div style={styles.calendarContainer}>
            <div style={styles.calendarHeader}>
              <div></div>
              <div style={styles.calendarNav}>
                <button 
                  style={styles.navButton}
                  onClick={() => {
                    const newDate = new Date(currentDate);
                    newDate.setMonth(newDate.getMonth() - 1);
                    setCurrentDate(newDate);
                  }}
                >
                  &lt;
                </button>
                <button 
                  style={styles.navButton}
                  onClick={() => {
                    const newDate = new Date(currentDate);
                    newDate.setMonth(newDate.getMonth() + 1);
                    setCurrentDate(newDate);
                  }}
                >
                  &gt;
                </button>
              </div>
            </div>
            <div style={styles.weekDays}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} style={styles.weekDay}>{day}</div>
              ))}
            </div>
            <div style={styles.calendarGrid}>
              {renderCalendar()}
            </div>
          </div>
        </div>
      </div>

      {/* Gantt Chart */}
      <div style={styles.ganttSection}>
        <div style={styles.ganttHeader}>
          <div>
            <h3 style={{margin: 0, fontSize: '18px', fontWeight: '600'}}>Tasks</h3>
          </div>
          <div style={styles.viewToggle}>
            <button 
              style={{
                ...styles.viewButton,
                ...(ganttView === 'Day' ? styles.activeViewButton : {})
              }}
              onClick={() => setGanttView('Day')}
            >
              Day
            </button>
            <button 
              style={{
                ...styles.viewButton,
                ...(ganttView === 'Week' ? styles.activeViewButton : {})
              }}
              onClick={() => setGanttView('Week')}
            >
              Week
            </button>
            <button 
              style={{
                ...styles.viewButton,
                ...(ganttView === 'Month' ? styles.activeViewButton : {})
              }}
              onClick={() => setGanttView('Month')}
            >
              Month
            </button>
          </div>
        </div>
        {renderGanttTimeline()}
        {renderGanttTasks()}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          marginTop: '24px',
          paddingTop: '24px',
          borderTop: '1px solid #E2E8F0'
        }}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <span style={{fontSize: '14px', color: '#718096', fontWeight: '500'}}>Project Progress:</span>
            <div style={{width: '120px', height: '8px', backgroundColor: '#E2E8F0', borderRadius: '4px', overflow: 'hidden'}}>
              <div style={{width: '25%', height: '100%', backgroundColor: '#3498DB'}}></div>
            </div>
            <span style={{fontSize: '14px', fontWeight: '600'}}>25%</span>
          </div>
          <div style={{fontSize: '13px', color: '#718096'}}>
            Timeline: Mar 1 - July 30, 2025
          </div>
          <div style={{fontSize: '13px', color: '#DC2626', fontWeight: '500'}}>
            • Critical Path
          </div>
          <div style={{display: 'flex', gap: '16px', marginLeft: 'auto', fontSize: '12px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
              <span style={{width: '12px', height: '12px', backgroundColor: '#2ECC71', borderRadius: '2px', display: 'inline-block'}}></span>
              <span style={{color: '#718096'}}>Completed (3)</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
              <span style={{width: '12px', height: '12px', backgroundColor: '#3498DB', borderRadius: '2px', display: 'inline-block'}}></span>
              <span style={{color: '#718096'}}>In Progress (5)</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
              <span style={{width: '12px', height: '12px', backgroundColor: '#E67E22', borderRadius: '2px', display: 'inline-block'}}></span>
              <span style={{color: '#718096'}}>At Risk (2)</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
              <span style={{width: '12px', height: '12px', backgroundColor: '#95A5A6', borderRadius: '2px', display: 'inline-block'}}></span>
              <span style={{color: '#718096'}}>Not Started (15)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Client Information and AI Insights */}
      <div style={styles.bottomGrid}>
        {/* Client Information */}
        <div style={styles.card}>
          <div style={{marginBottom: '20px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={styles.cardTitle}>
                <span>💡</span> Client Information
              </div>
              <button 
                style={styles.linkButton}
                onClick={() => setShowClientInfoModal(true)}
              >
                View All
              </button>
            </div>
          </div>
          <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
            <div style={{
              flex: '1 1 calc(50% - 6px)',
              minWidth: '150px',
              padding: '16px',
              backgroundColor: '#F7F9FC',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '13px', color: '#718096', marginBottom: '4px'}}>Sales Deposit</div>
            </div>
            <div style={{
              flex: '1 1 calc(50% - 6px)',
              minWidth: '150px',
              padding: '16px',
              backgroundColor: '#F7F9FC',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '13px', color: '#718096', marginBottom: '4px'}}>Client Name</div>
            </div>
            <div style={{
              flex: '1 1 calc(50% - 6px)',
              minWidth: '150px',
              padding: '16px',
              backgroundColor: '#F7F9FC',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '13px', color: '#718096', marginBottom: '4px'}}>Procurement</div>
            </div>
            <div style={{
              flex: '1 1 calc(50% - 6px)',
              minWidth: '150px',
              padding: '16px',
              backgroundColor: '#F7F9FC',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '13px', color: '#718096', marginBottom: '4px'}}>Title 4</div>
            </div>
            <div style={{
              flex: '1 1 calc(50% - 6px)',
              minWidth: '150px',
              padding: '16px',
              backgroundColor: '#F7F9FC',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '13px', color: '#718096', marginBottom: '4px'}}>Title 5</div>
            </div>
            <div style={{
              flex: '1 1 calc(50% - 6px)',
              minWidth: '150px',
              padding: '16px',
              backgroundColor: '#F7F9FC',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '13px', color: '#718096', marginBottom: '4px'}}>Title 6</div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div style={styles.card}>
          <div style={{marginBottom: '20px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={styles.cardTitle}>
                <span>💡</span> AI Insights & Recommendations
              </div>
              <button 
                style={styles.linkButton}
                onClick={() => setShowViewAllInsightsModal(true)}
              >
                View All
              </button>
            </div>
          </div>
          <div>
            {aiInsights.map((insight, index) => (
              <div key={index} style={styles.insightItem}>
                <div style={styles.insightIcon}>{insight.icon}</div>
                <div style={styles.insightContent}>
                  <div style={styles.insightHeader}>
                    <div style={styles.insightTitle}>{insight.title}</div>
                    <div style={{
                      ...styles.insightBadge,
                      backgroundColor: insight.priority === 'HIGH' ? '#FEE2E2' : insight.priority === 'MEDIUM' ? '#FEF3C7' : '#DBEAFE',
                      color: insight.priority === 'HIGH' ? '#DC2626' : insight.priority === 'MEDIUM' ? '#D97706' : '#2563EB'
                    }}>
                      {insight.priority}
                    </div>
                  </div>
                  <div style={styles.insightDescription}>{insight.description}</div>
                </div>
                <button 
                  style={{
                    ...styles.actionButton,
                    backgroundColor: insight.priority === 'HIGH' ? '#FEE2E2' : insight.priority === 'MEDIUM' ? '#FEF3C7' : '#DBEAFE',
                    color: insight.priority === 'HIGH' ? '#DC2626' : insight.priority === 'MEDIUM' ? '#D97706' : '#2563EB'
                  }}
                  onClick={() => {
                    setSelectedInsight(insight);
                    setShowInsightDetailModal(true);
                  }}
                >
                  {insight.priority === 'HIGH' ? 'View Details' : insight.priority === 'MEDIUM' ? 'Process' : 'Review'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>
                <span>🔐</span> To-Do List Login
              </h2>
              <button 
                style={styles.closeButtonIcon}
                onClick={() => setShowLoginModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <form onSubmit={handleLoginSubmit}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Email Address</label>
                  <input
                    type="email"
                    style={emailFocused ? {...styles.formInput, ...styles.formInputFocus} : styles.formInput}
                    placeholder="Enter your email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Password</label>
                  <input
                    type="password"
                    style={passwordFocused ? {...styles.formInput, ...styles.formInputFocus} : styles.formInput}
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    required
                  />
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                  <label style={{display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#4A5568'}}>
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <a href="#" style={styles.forgotPassword}>Forgot password?</a>
                </div>
                <button 
                  type="submit" 
                  style={loginHovered ? {...styles.loginButton, ...styles.loginButtonHover} : styles.loginButton}
                  onMouseEnter={() => setLoginHovered(true)}
                  onMouseLeave={() => setLoginHovered(false)}
                >
                  Sign In
                </button>
              </form>
              <div style={styles.socialLogin}>
                <button style={styles.socialButton}>
                  <span>🔵</span> Google
                </button>
                <button style={styles.socialButton}>
                  <span>📘</span> Facebook
                </button>
                <button style={styles.socialButton}>
                  <span>🟦</span> Microsoft
                </button>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <div style={{fontSize: '14px', color: '#718096'}}>
                Don't have an account? <a href="#" style={styles.forgotPassword}>Sign up</a>
              </div>
              <button 
                style={styles.closeButton}
                onClick={() => setShowLoginModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Todo Modal */}
      {showAddTodoModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>
                <span>➕</span> Add New Task
              </h2>
              <button 
                style={styles.closeButtonIcon}
                onClick={() => setShowAddTodoModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <form onSubmit={handleAddTodo}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Task Title</label>
                  <input
                    type="text"
                    style={titleFocused ? {...styles.formInput, ...styles.formInputFocus} : styles.formInput}
                    placeholder="Enter task title"
                    value={newTodo.title}
                    onChange={(e) => setNewTodo({...newTodo, title: e.target.value})}
                    onFocus={() => setTitleFocused(true)}
                    onBlur={() => setTitleFocused(false)}
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Time</label>
                  <input
                    type="text"
                    style={timeFocused ? {...styles.formInput, ...styles.formInputFocus} : styles.formInput}
                    placeholder="e.g., 10:00 AM"
                    value={newTodo.time}
                    onChange={(e) => setNewTodo({...newTodo, time: e.target.value})}
                    onFocus={() => setTimeFocused(true)}
                    onBlur={() => setTimeFocused(false)}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Description</label>
                  <textarea
                    style={descriptionFocused ? {...styles.formInput, ...styles.formInputFocus, minHeight: '100px', resize: 'vertical'} : {...styles.formInput, minHeight: '100px', resize: 'vertical'}}
                    placeholder="Enter task description"
                    value={newTodo.description}
                    onChange={(e) => setNewTodo({...newTodo, description: e.target.value})}
                    onFocus={() => setDescriptionFocused(true)}
                    onBlur={() => setDescriptionFocused(false)}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Assignee</label>
                  <input
                    type="text"
                    style={assigneeFocused ? {...styles.formInput, ...styles.formInputFocus} : styles.formInput}
                    placeholder="Enter assignee name"
                    value={newTodo.assignee}
                    onChange={(e) => setNewTodo({...newTodo, assignee: e.target.value})}
                    onFocus={() => setAssigneeFocused(true)}
                    onBlur={() => setAssigneeFocused(false)}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Priority</label>
                  <select
                    style={priorityFocused ? {...styles.formInput, ...styles.formInputFocus} : styles.formInput}
                    value={newTodo.priority}
                    onChange={(e) => setNewTodo({...newTodo, priority: e.target.value})}
                    onFocus={() => setPriorityFocused(true)}
                    onBlur={() => setPriorityFocused(false)}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
                <button 
                  type="submit" 
                  style={addTaskHovered ? {...styles.loginButton, ...styles.loginButtonHover} : styles.loginButton}
                  onMouseEnter={() => setAddTaskHovered(true)}
                  onMouseLeave={() => setAddTaskHovered(false)}
                >
                  Add Task
                </button>
              </form>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={styles.closeButton}
                onClick={() => setShowAddTodoModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View All Todos Modal */}
      {showViewAllTodosModal && (
        <div style={styles.modalOverlay}>
          <div style={{...styles.modalContent, width: '700px'}}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>
                <span>📋</span> All Tasks
              </h2>
              <button 
                style={styles.closeButtonIcon}
                onClick={() => setShowViewAllTodosModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <div style={{marginBottom: '16px'}}>
                <input 
                  type="text" 
                  placeholder="🔍 Search tasks..." 
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div style={{maxHeight: '400px', overflowY: 'auto'}}>
                {todos.map((todo, index) => (
                  <div key={index} style={styles.todoItem}>
                    <div style={styles.todoHeader}>
                      <div style={styles.todoTitle}>
                        <span style={styles.todoIcon}>🏢</span>
                        {todo.title}
                      </div>
                      <div style={styles.priorityBadge}>{todo.priority}</div>
                    </div>
                    <div style={styles.todoTime}>{todo.time}</div>
                    <div style={styles.todoDescription}>{todo.description}</div>
                    <div style={styles.todoFooter}>
                      <div style={{
                        ...styles.avatar,
                        backgroundColor: todo.avatarColor || '#6c757d'
                      }}>{todo.avatar}</div>
                      <div style={styles.assigneeName}>{todo.assignee}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={styles.closeButton}
                onClick={() => setShowViewAllTodosModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Today Todos Modal */}
      {showTodayTodosModal && (
        <div style={styles.modalOverlay}>
          <div style={{...styles.modalContent, width: '800px'}}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={{...styles.modalTitle, margin: 0}}>Today's Tasks</h2>
                <div style={{fontSize: '14px', opacity: 0.9, marginTop: '4px'}}>December 1, 2024 • Sunday</div>
              </div>
              <button 
                style={styles.closeButtonIcon}
                onClick={() => setShowTodayTodosModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <div style={styles.taskStats}>
                <div style={styles.taskStatCard}>
                  <div style={styles.taskStatValue}>8</div>
                  <div style={styles.taskStatLabel}>Total Tasks</div>
                </div>
                <div style={styles.taskStatCard}>
                  <div style={styles.taskStatValue}>3</div>
                  <div style={styles.taskStatLabel}>Completed</div>
                </div>
                <div style={styles.taskStatCard}>
                  <div style={styles.taskStatValue}>5</div>
                  <div style={styles.taskStatLabel}>Pending</div>
                </div>
              </div>
              
              <div style={{marginBottom: '20px'}}>
                <h3 style={{fontSize: '16px', fontWeight: '600', marginBottom: '12px'}}>High Priority</h3>
                {todos.filter(todo => todo.priority === 'HIGH').map((todo, index) => (
                  <div key={index} style={styles.taskCard}>
                    <div style={styles.taskCardHeader}>
                      <div style={styles.taskCardTitle}>{todo.title}</div>
                      <div style={styles.taskCardMeta}>{todo.time}</div>
                    </div>
                    <div style={{fontSize: '14px', color: '#4A5568', marginBottom: '8px'}}>
                      {todo.description}
                    </div>
                    <div style={styles.todoFooter}>
                      <div style={{
                        ...styles.avatar,
                        backgroundColor: todo.avatarColor || '#6c757d'
                      }}>{todo.avatar}</div>
                      <div style={styles.assigneeName}>{todo.assignee}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div>
                <h3 style={{fontSize: '16px', fontWeight: '600', marginBottom: '12px'}}>All Tasks</h3>
                {todos.map((todo, index) => (
                  <div key={index} style={styles.taskCard}>
                    <div style={styles.taskCardHeader}>
                      <div style={styles.taskCardTitle}>{todo.title}</div>
                      <div style={styles.taskCardMeta}>{todo.time}</div>
                    </div>
                    <div style={{fontSize: '14px', color: '#4A5568', marginBottom: '8px'}}>
                      {todo.description}
                    </div>
                    <div style={styles.todoFooter}>
                      <div style={{
                        ...styles.avatar,
                        backgroundColor: todo.avatarColor || '#6c757d'
                      }}>{todo.avatar}</div>
                      <div style={styles.assigneeName}>{todo.assignee}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={styles.closeButton}
                onClick={() => setShowTodayTodosModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Week Todos Modal */}
      {showWeekTodosModal && (
        <div style={styles.modalOverlay}>
          <div style={{...styles.modalContent, width: '800px'}}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={{...styles.modalTitle, margin: 0}}>This Week's Tasks</h2>
                <div style={{fontSize: '14px', opacity: 0.9, marginTop: '4px'}}>December 1 - December 7, 2024</div>
              </div>
              <button 
                style={styles.closeButtonIcon}
                onClick={() => setShowWeekTodosModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <div style={styles.taskStats}>
                <div style={styles.taskStatCard}>
                  <div style={styles.taskStatValue}>24</div>
                  <div style={styles.taskStatLabel}>Total Tasks</div>
                </div>
                <div style={styles.taskStatCard}>
                  <div style={styles.taskStatValue}>12</div>
                  <div style={styles.taskStatLabel}>Completed</div>
                </div>
                <div style={styles.taskStatCard}>
                  <div style={styles.taskStatValue}>12</div>
                  <div style={styles.taskStatLabel}>Pending</div>
                </div>
              </div>
              
              <div style={{marginBottom: '20px'}}>
                <h3 style={{fontSize: '16px', fontWeight: '600', marginBottom: '12px'}}>Monday, Dec 2</h3>
                {todos.map((todo, index) => (
                  <div key={index} style={styles.taskCard}>
                    <div style={styles.taskCardHeader}>
                      <div style={styles.taskCardTitle}>{todo.title}</div>
                      <div style={styles.taskCardMeta}>{todo.time}</div>
                    </div>
                    <div style={{fontSize: '14px', color: '#4A5568', marginBottom: '8px'}}>
                      {todo.description}
                    </div>
                    <div style={styles.todoFooter}>
                      <div style={{
                        ...styles.avatar,
                        backgroundColor: todo.avatarColor || '#6c757d'
                      }}>{todo.avatar}</div>
                      <div style={styles.assigneeName}>{todo.assignee}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div style={{marginBottom: '20px'}}>
                <h3 style={{fontSize: '16px', fontWeight: '600', marginBottom: '12px'}}>Tuesday, Dec 3</h3>
                <div style={styles.taskCard}>
                  <div style={styles.taskCardHeader}>
                    <div style={styles.taskCardTitle}>Team Meeting</div>
                    <div style={styles.taskCardMeta}>2:00 PM</div>
                  </div>
                  <div style={{fontSize: '14px', color: '#4A5568', marginBottom: '8px'}}>
                    Weekly project status review with all team members
                  </div>
                  <div style={styles.todoFooter}>
                    <div style={{
                      ...styles.avatar,
                      backgroundColor: '#9B59B6'
                    }}>TM</div>
                    <div style={styles.assigneeName}>Team Members</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 style={{fontSize: '16px', fontWeight: '600', marginBottom: '12px'}}>Wednesday, Dec 4</h3>
                <div style={styles.taskCard}>
                  <div style={styles.taskCardHeader}>
                    <div style={styles.taskCardTitle}>Client Presentation</div>
                    <div style={styles.taskCardMeta}>10:00 AM</div>
                  </div>
                  <div style={{fontSize: '14px', color: '#4A5568', marginBottom: '8px'}}>
                    Present project progress to client stakeholders
                  </div>
                  <div style={styles.todoFooter}>
                    <div style={{
                      ...styles.avatar,
                      backgroundColor: '#3498DB'
                    }}>PM</div>
                    <div style={styles.assigneeName}>Project Manager</div>
                  </div>
                </div>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={styles.closeButton}
                onClick={() => setShowWeekTodosModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Client Information Modal */}
      {showClientInfoModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>
                <span>👥</span> Client Information
              </h2>
              <button 
                style={styles.closeButtonIcon}
                onClick={() => setShowClientInfoModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px'}}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Sales Deposit</label>
                  <div style={styles.displayField}>$125,000</div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Client Name</label>
                  <div style={styles.displayField}>John Smith</div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Procurement</label>
                  <div style={styles.displayField}>In Progress</div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Project Status</label>
                  <div style={styles.displayField}>Active</div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Contract Value</label>
                  <div style={styles.displayField}>$450,000</div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Start Date</label>
                  <div style={styles.displayField}>March 15, 2025</div>
                </div>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={styles.closeButton}
                onClick={() => setShowClientInfoModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View All Insights Modal */}
      {showViewAllInsightsModal && (
        <div style={styles.modalOverlay}>
          <div style={{...styles.modalContent, width: '700px'}}>
            <div style={{...styles.modalHeader, backgroundColor: 'white', color: '#1A202C'}}>
              <h2 style={{...styles.modalTitle, color: '#1A202C'}}>
                <span>💡</span> All AI Insights & Recommendations
              </h2>
              <button 
                style={{...styles.closeButtonIcon, color: '#1A202C'}}
                onClick={() => setShowViewAllInsightsModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <div style={{maxHeight: '400px', overflowY: 'auto'}}>
                {aiInsights.map((insight, index) => (
                  <div key={index} style={styles.insightItem}>
                    <div style={styles.insightIcon}>{insight.icon}</div>
                    <div style={styles.insightContent}>
                      <div style={styles.insightHeader}>
                        <div style={styles.insightTitle}>{insight.title}</div>
                        <div style={{
                          ...styles.insightBadge,
                          backgroundColor: insight.priority === 'HIGH' ? '#FEE2E2' : insight.priority === 'MEDIUM' ? '#FEF3C7' : '#DBEAFE',
                          color: insight.priority === 'HIGH' ? '#DC2626' : insight.priority === 'MEDIUM' ? '#D97706' : '#2563EB'
                        }}>
                          {insight.priority}
                        </div>
                      </div>
                      <div style={styles.insightDescription}>{insight.description}</div>
                    </div>
                    <button 
                      style={{
                        ...styles.actionButton,
                        backgroundColor: insight.priority === 'HIGH' ? '#FEE2E2' : insight.priority === 'MEDIUM' ? '#FEF3C7' : '#DBEAFE',
                        color: insight.priority === 'HIGH' ? '#DC2626' : insight.priority === 'MEDIUM' ? '#D97706' : '#2563EB'
                      }}
                      onClick={() => {
                        setSelectedInsight(insight);
                        setShowViewAllInsightsModal(false);
                        setShowInsightDetailModal(true);
                      }}
                    >
                      {insight.priority === 'HIGH' ? 'View Details' : insight.priority === 'MEDIUM' ? 'Process' : 'Review'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={styles.closeButton}
                onClick={() => setShowViewAllInsightsModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Insight Detail Modal */}
      {showInsightDetailModal && selectedInsight && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={{...styles.modalHeader, backgroundColor: 'white', color: '#1A202C'}}>
              <h2 style={{...styles.modalTitle, color: '#1A202C'}}>
                <span>{selectedInsight.icon}</span> {selectedInsight.title}
              </h2>
              <button 
                style={{...styles.closeButtonIcon, color: '#1A202C'}}
                onClick={() => setShowInsightDetailModal(false)}
              >
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Priority</label>
                <div style={{
                  ...styles.displayField,
                  backgroundColor: selectedInsight.priority === 'HIGH' ? '#FEE2E2' : selectedInsight.priority === 'MEDIUM' ? '#FEF3C7' : '#DBEAFE',
                  color: selectedInsight.priority === 'HIGH' ? '#DC2626' : selectedInsight.priority === 'MEDIUM' ? '#D97706' : '#2563EB',
                  fontWeight: '600'
                }}>
                  {selectedInsight.priority}
                </div>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Description</label>
                <div style={{...styles.displayField, minHeight: '80px'}}>
                  {selectedInsight.description}
                </div>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Recommended Action</label>
                <div style={{...styles.displayField, minHeight: '80px'}}>
                  {selectedInsight.priority === 'HIGH' ? 
                    'Schedule an immediate review with the project team to assess the weather impact and develop contingency plans.' : 
                    selectedInsight.priority === 'MEDIUM' ? 
                    'Process the deposits through the standard financial workflow and update client accounts.' : 
                    'Review the permit applications and ensure all required documentation is complete before submission.'
                  }
                </div>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Timeline</label>
                <div style={styles.displayField}>
                  {selectedInsight.priority === 'HIGH' ? 'Immediate' : selectedInsight.priority === 'MEDIUM' ? 'Within 3 days' : 'Within 1 week'}
                </div>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={{
                  ...styles.loginButton,
                  backgroundColor: selectedInsight.priority === 'HIGH' ? '#DC2626' : selectedInsight.priority === 'MEDIUM' ? '#D97706' : '#2563EB'
                }}
                onClick={() => setShowInsightDetailModal(false)}
              >
                {selectedInsight.priority === 'HIGH' ? 'Take Action' : selectedInsight.priority === 'MEDIUM' ? 'Process' : 'Review'}
              </button>
              <button 
                style={styles.closeButton}
                onClick={() => setShowInsightDetailModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CeoDashboard;