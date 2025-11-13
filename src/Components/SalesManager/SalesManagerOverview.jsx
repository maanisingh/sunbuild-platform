import React, { useState } from 'react';
import { Card, Button, Form, Badge, ProgressBar, Modal, Alert } from 'react-bootstrap';
import { FaPhone, FaCheck, FaUser, FaCalendar, FaPlus, FaChevronLeft, FaChevronRight, FaEnvelope, FaPhoneAlt, FaVideo } from 'react-icons/fa';
import { FiTrendingUp, FiDollarSign, FiFileText, FiUsers, FiTarget, FiCheckCircle } from 'react-icons/fi';
import { MdOutlineCalendarToday } from 'react-icons/md';
import { BsExclamationTriangle, BsBoxSeam, BsBuilding } from 'react-icons/bs';

const SalesManagerOverview = () => {
  // State management
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalData, setModalData] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', variant: 'success' });
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Foundation Inspection', time: '10:32 AM', description: 'Scheduled inspection for Sunview project site A', assignee: 'John Davis', priority: 'HIGH', completed: false },
    { id: 2, title: 'Material Delivery', time: '9:15 AM', description: 'Lumber shipment arrival for Aspen Living project', assignee: 'Sarah Mitchell', priority: 'HIGH', completed: false }
  ]);
  const [taskFilter, setTaskFilter] = useState('Today');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [taskForm, setTaskForm] = useState({ title: '', time: '', description: '', assignee: '', priority: 'MEDIUM' });

  // Data
  const metrics = [
    { id: 1, icon: <FiUsers size={24} color="#6c5ce7" />, title: 'Total Leads', value: '156', change: '+11.01%', trend: 'up', details: '32 new leads this month' },
    { id: 2, icon: <FiFileText size={24} color="#6c5ce7" />, title: 'Active Proposals', value: '23', change: '+11.01%', trend: 'up', details: '5 proposals sent this week' },
    { id: 3, icon: <FiTarget size={24} color="#6c5ce7" />, title: 'Conversion Rate', value: '68%', change: '+11.01%', trend: 'up', details: 'Above industry average' },
    { id: 4, icon: <FiDollarSign size={24} color="#6c5ce7" />, title: 'Average Deal Size', value: '$485K', change: '+11.01%', trend: 'up', details: 'Increased by 15% this quarter' },
    { id: 5, icon: <FiCheckCircle size={24} color="#6c5ce7" />, title: 'Closed Deals', value: '12', change: '+11.01%', trend: 'up', details: '3 deals closed this week' },
    { id: 6, icon: <FiTrendingUp size={24} color="#6c5ce7" />, title: 'Revenue', value: '$850K', change: '+11.01%', trend: 'up', details: 'On track to meet quarterly goals' }
  ];

  const activities = [
    { id: 1, icon: <FaPhone size={16} color="#6c5ce7" />, title: 'Follow-up call with Chen Family', description: 'Positive response, site visit scheduled', time: '2 hours ago', type: 'call' },
    { id: 2, icon: <FaCheck size={16} color="#2ecc71" />, title: 'Proposal sent to Wilson Estate', description: 'Delivered and opened', time: '4 hours ago', type: 'proposal' },
    { id: 3, icon: <FaUser size={16} color="#6c5ce7" />, title: 'Initial consultation with Thompson', description: 'Budget confirmed, needs qualified', time: '1 day ago', type: 'meeting' }
  ];

  const pipelineStages = [
    { id: 1, stage: 'Initial Contact', leads: 45, progress: 60, details: 'New leads from website and referrals' },
    { id: 2, stage: 'Qualification', leads: 32, progress: 50, details: 'Budget and needs confirmed' },
    { id: 3, stage: 'Proposal', leads: 23, progress: 40, details: 'Proposals sent, awaiting response' },
    { id: 4, stage: 'Negotiation', leads: 12, progress: 30, details: 'Price and terms discussion' },
    { id: 5, stage: 'Closed Won', leads: 8, progress: 20, details: 'Contracts signed and deposits received' }
  ];

  const hotLead = {
    id: 1, name: "Robert & Maria Chen", email: "robert.chen@mail.com", phone: "(604) 55-0123",
    value: "$675,000", source: "Website", lastContact: "25/08/2025"
  };

  const clients = [
    { id: 1, name: 'Sales Deposit', value: '$125,000', status: 'active', contact: 'sales@company.com' },
    { id: 2, name: 'Client Name', value: '$85,000', status: 'active', contact: 'client@example.com' },
    { id: 3, name: 'Procurement', value: '$210,000', status: 'pending', contact: 'procurement@company.com' },
    { id: 4, name: 'Title 4', value: '$95,000', status: 'active', contact: 'title4@example.com' },
    { id: 5, name: 'Title 5', value: '$150,000', status: 'pending', contact: 'title5@example.com' },
    { id: 6, name: 'Title 6', value: '$175,000', status: 'active', contact: 'title6@example.com' }
  ];

  const insights = [
    {
      id: 1, icon: <BsExclamationTriangle size={16} color="#e74c3c" />, title: 'Quality Risk', status: 'HIGH',
      description: 'Weather conditions may impact concrete', action: 'View Details',
      details: 'Weather forecasts indicate potential rain in next 48 hours. Consider rescheduling.'
    },
    {
      id: 2, icon: <BsBoxSeam size={16} color="#2ecc71" />, title: 'Deposits', status: 'MEDIUM',
      description: '$245k in client deposits expected', action: 'Process',
      details: 'Three clients indicated deposits totaling $245,000 by end of week.'
    },
    {
      id: 3, icon: <BsBuilding size={16} color="#6c5ce7" />, title: 'Documents', status: 'NEW',
      description: '3 permit applications require', action: 'Review',
      details: 'Building permit applications require review before Friday submission.'
    }
  ];

  // Utility functions
  const showNotification = (message, variant = 'success') => {
    setNotification({ show: true, message, variant });
    setTimeout(() => setNotification(prev => ({ ...prev, show: false })), 3000);
  };

  const openModal = (type, data = null) => {
    setModalType(type);
    setModalData(data);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setModalData(null);
    setTaskForm({ title: '', time: '', description: '', assignee: '', priority: 'MEDIUM' });
  };

  // Calendar functions
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    
    return days;
  };

  const changeMonth = (direction) => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + direction, 1));
    showNotification(`Navigating to ${direction > 0 ? 'next' : 'previous'} month`);
  };

  const formatMonth = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Task functions
  const handleTaskSubmit = () => {
    if (modalData) {
      setTasks(tasks.map(t => t.id === modalData.id ? { ...t, ...taskForm } : t));
      showNotification('Task updated successfully!');
    } else {
      setTasks([...tasks, { ...taskForm, id: tasks.length + 1, completed: false }]);
      showNotification('New task added successfully!');
    }
    closeModal();
  };

  const toggleTaskComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    showNotification('Task status updated!');
  };

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Modal content renderer
  const renderModalContent = () => {
    switch(modalType) {
      case 'task':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{modalData ? 'Edit Task' : 'Add New Task'}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Task Title</Form.Label>
                  <Form.Control value={taskForm.title} onChange={e => setTaskForm({...taskForm, title: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Time</Form.Label>
                  <Form.Control value={taskForm.time} onChange={e => setTaskForm({...taskForm, time: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control as="textarea" rows={3} value={taskForm.description} onChange={e => setTaskForm({...taskForm, description: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Assignee</Form.Label>
                  <Form.Control value={taskForm.assignee} onChange={e => setTaskForm({...taskForm, assignee: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Priority</Form.Label>
                  <Form.Select value={taskForm.priority} onChange={e => setTaskForm({...taskForm, priority: e.target.value})}>
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </Form.Select>
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Cancel</Button>
              <Button variant="primary" onClick={handleTaskSubmit}>{modalData ? 'Update' : 'Save'}</Button>
            </Modal.Footer>
          </>
        );
      
      case 'metric':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{modalData?.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p><strong>Current Value:</strong> {modalData?.value}</p>
              <p><strong>Change:</strong> {modalData?.change}</p>
              <p><strong>Details:</strong> {modalData?.details}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
              <Button variant="primary">View Full Report</Button>
            </Modal.Footer>
          </>
        );
      
      case 'client':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{modalData?.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p><strong>Value:</strong> {modalData?.value}</p>
              <p><strong>Status:</strong> <Badge bg={modalData?.status === 'active' ? 'success' : 'warning'}>{modalData?.status}</Badge></p>
              <p><strong>Contact:</strong> {modalData?.contact}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
              <Button variant="primary">View Full Profile</Button>
            </Modal.Footer>
          </>
        );
      
      case 'insight':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{modalData?.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Badge bg={modalData?.status === 'HIGH' ? 'danger' : modalData?.status === 'MEDIUM' ? 'success' : 'primary'} className="mb-2">
                {modalData?.status}
              </Badge>
              <p>{modalData?.description}</p>
              <hr />
              <p>{modalData?.details}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
              <Button variant="primary" onClick={() => { showNotification(`Action taken: ${modalData?.action}`); closeModal(); }}>
                Take Action
              </Button>
            </Modal.Footer>
          </>
        );

      case 'hotLead':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>Hot Lead Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p><strong>Name:</strong> {hotLead.name}</p>
              <p><strong>Email:</strong> {hotLead.email}</p>
              <p><strong>Phone:</strong> {hotLead.phone}</p>
              <p><strong>Value:</strong> {hotLead.value}</p>
              <p><strong>Source:</strong> {hotLead.source}</p>
              <p><strong>Last Contact:</strong> {hotLead.lastContact}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Close</Button>
              <Button variant="primary" onClick={() => { showNotification(`Creating proposal for ${hotLead.name}`); closeModal(); }}>
                Create Proposal
              </Button>
            </Modal.Footer>
          </>
        );

      case 'proposal':
        return (
          <>
            <Modal.Header closeButton>
              <Modal.Title>Create Proposal</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Client Name</Form.Label>
                  <Form.Control defaultValue={hotLead.name} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Project Value</Form.Label>
                  <Form.Control defaultValue={hotLead.value} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Project Description</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Enter project details..." />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Timeline</Form.Label>
                  <Form.Control placeholder="Estimated completion date" />
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={closeModal}>Cancel</Button>
              <Button variant="primary" onClick={() => { showNotification(`Proposal sent to ${hotLead.name}`); closeModal(); }}>
                Send Proposal
              </Button>
            </Modal.Footer>
          </>
        );
      
      default:
        return null;
    }
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', backgroundColor: '#f8f9fa', padding: '20px', minHeight: '100vh' }}>
      {/* Notification */}
      {notification.show && (
        <Alert variant={notification.variant} className="position-fixed" style={{ top: '20px', right: '20px', zIndex: 9999, minWidth: '300px' }} dismissible onClose={() => setNotification(prev => ({ ...prev, show: false }))}>
          {notification.message}
        </Alert>
      )}

      {/* Header */}
      <div style={{ backgroundColor: '#FFF8E1', padding: '10px 15px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ backgroundColor: '#9C27B0', width: '24px', height: '24px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px' }}>S</div>
          <span style={{ fontWeight: '600', color: '#333' }}>Sales Management</span>
        </div>
      </div>

      {/* Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '20px' }}>
        {metrics.map(item => (
          <Card key={item.id} style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', cursor: 'pointer' }} onClick={() => openModal('metric', item)}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#f0f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</div>
              <div style={{ marginLeft: '12px' }}>
                <div style={{ fontSize: '14px', color: '#6c757d', fontWeight: '500' }}>{item.title}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                  <span style={{ fontSize: '24px', fontWeight: '700', color: '#2d3436' }}>{item.value}</span>
                  <span style={{ fontSize: '12px', color: '#2ecc71', fontWeight: '600' }}>{item.change}</span>
                  <FaChevronLeft size={10} color="#2ecc71" style={{ transform: 'rotate(-45deg)' }} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* Recent Activities */}
        <Card style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>Recent Activities</h5>
            <Button variant="link" size="sm" style={{ fontSize: '12px', color: '#6c5ce7' }} onClick={() => showNotification('Opening all activities...')}>View All</Button>
          </div>
          {activities.map(activity => (
            <div key={activity.id} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e9ecef', backgroundColor: '#fafafa', display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#f0f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{activity.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#2d3436', marginBottom: '4px' }}>{activity.title}</div>
                <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '4px' }}>{activity.description}</div>
                <div style={{ fontSize: '12px', color: '#888', fontWeight: '500' }}>{activity.time}</div>
              </div>
            </div>
          ))}
        </Card>

        {/* To Do List */}
        <Card style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#fff0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaCalendar size={14} color="#e74c3c" />
              </div>
              <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>To Do List</h5>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button variant="outline-secondary" size="sm" style={{ fontSize: '12px' }} onClick={() => showNotification('Opening all tasks...')}>View All</Button>
              <Button variant="warning" size="sm" style={{ fontSize: '12px' }} onClick={() => openModal('task')}>Add New</Button>
            </div>
          </div>
          <Form.Control type="text" placeholder="Search" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ marginBottom: '16px' }} />
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            <Button variant={taskFilter === 'Today' ? 'primary' : 'light'} size="sm" style={{ flex: 1, fontSize: '12px' }} onClick={() => { setTaskFilter('Today'); showNotification('Filter changed to Today'); }}>Today</Button>
            <Button variant={taskFilter === 'Week' ? 'primary' : 'light'} size="sm" style={{ flex: 1, fontSize: '12px' }} onClick={() => { setTaskFilter('Week'); showNotification('Filter changed to Week'); }}>Week</Button>
          </div>
          {filteredTasks.map(task => (
            <div key={task.id} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e9ecef', backgroundColor: task.completed ? '#e8f5e8' : '#fafafa', display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px', cursor: 'pointer' }} onClick={() => { setTaskForm(task); openModal('task', task); }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#e8f5e8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaCheck size={14} color="#2ecc71" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#2d3436', textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</div>
                  <div style={{ fontSize: '12px', color: '#888', fontWeight: '500' }}>{task.time}</div>
                </div>
                <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '8px' }}>{task.description}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '12px', backgroundColor: '#e8f5e8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FaUser size={12} color="#2ecc71" />
                  </div>
                  <span style={{ fontSize: '12px', color: '#6c757d' }}>{task.assignee}</span>
                  {task.priority && <Badge bg="danger" style={{ fontSize: '10px' }}>{task.priority}</Badge>}
                  <Button variant="outline-success" size="sm" style={{ fontSize: '10px', marginLeft: 'auto' }} onClick={(e) => { e.stopPropagation(); toggleTaskComplete(task.id); }}>
                    {task.completed ? 'Undo' : 'Complete'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </Card>

        {/* Calendar */}
        <Card style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#fff0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MdOutlineCalendarToday size={16} color="#e74c3c" />
              </div>
              <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>{formatMonth(currentMonth)}</h5>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={() => changeMonth(-1)}>
                <FaChevronLeft size={12} color="#6c757d" />
              </div>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={() => changeMonth(1)}>
                <FaChevronRight size={12} color="#6c757d" />
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#6c757d', padding: '4px' }}>{day}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {getDaysInMonth(currentMonth).map((day, index) => (
              <div key={index} style={{ textAlign: 'center', fontSize: '12px', padding: '8px', borderRadius: '4px', backgroundColor: day === new Date().getDate() && currentMonth.getMonth() === new Date().getMonth() ? '#6c5ce7' : 'transparent', color: day === new Date().getDate() && currentMonth.getMonth() === new Date().getMonth() ? 'white' : '#2d3436', cursor: 'pointer' }} onClick={() => day && showNotification(`Selected day: ${day}`)}>
                {day || ''}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Sales Pipeline */}
      <Card style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginTop: '20px', marginBottom: '20px' }}>
        <h5 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>Sales Pipeline</h5>
        {pipelineStages.map(pipeline => (
          <div key={pipeline.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', cursor: 'pointer' }} onClick={() => showNotification(`Viewing ${pipeline.stage} details`)}>
            <div style={{ fontSize: '14px', fontWeight: '500', color: '#2d3436', minWidth: '120px' }}>{pipeline.stage}</div>
            <div style={{ flex: 1, height: '8px', borderRadius: '4px', backgroundColor: '#e9ecef', overflow: 'hidden' }}>
              <div style={{ width: `${pipeline.progress}%`, height: '100%', backgroundColor: '#ffc107', borderRadius: '4px 0 0 4px' }}></div>
              <div style={{ width: `${100 - pipeline.progress}%`, height: '100%', backgroundColor: '#6c5ce7', borderRadius: '0 4px 4px 0' }}></div>
            </div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#2d3436' }}>{pipeline.leads} Leads</div>
          </div>
        ))}
      </Card>

      {/* Hot Leads */}
      <Card style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
        <h5 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>Hot Leads - Immediate Action Required</h5>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', borderRadius: '8px', border: '1px solid #e9ecef', backgroundColor: '#fafafa', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#2d3436', marginBottom: '4px' }}>{hotLead.name}</div>
            <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '8px' }}>{hotLead.email} | {hotLead.phone}</div>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '8px' }}>
              <div style={{ fontSize: '12px', color: '#6c757d' }}><strong>Value:</strong> {hotLead.value}</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}><strong>Source:</strong> {hotLead.source}</div>
            </div>
            <div style={{ fontSize: '12px', color: '#6c757d' }}><strong>Last Contact:</strong> {hotLead.lastContact}</div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button variant="warning" size="sm" style={{ fontSize: '12px' }} onClick={() => openModal('hotLead', hotLead)}>Hot Lead</Button>
            <Button variant="outline-primary" size="sm" style={{ fontSize: '12px' }} onClick={() => openModal('proposal', hotLead)}>Proposal</Button>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ padding: '8px', borderRadius: '6px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }} onClick={() => showNotification(`Initiating call to ${hotLead.name}`)}>
              <FaPhoneAlt size={14} color="#6c757d" />
              <span style={{ fontSize: '12px', color: '#6c757d' }}>Call</span>
            </div>
            <div style={{ padding: '8px', borderRadius: '6px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }} onClick={() => showNotification(`Opening email for ${hotLead.email}`)}>
              <FaEnvelope size={14} color="#6c757d" />
              <span style={{ fontSize: '12px', color: '#6c757d' }}>Email</span>
            </div>
            <div style={{ padding: '8px', borderRadius: '6px', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }} onClick={() => showNotification(`Starting video call with ${hotLead.name}`)}>
              <FaVideo size={14} color="#6c757d" />
              <span style={{ fontSize: '12px', color: '#6c757d' }}>Video</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Client Information */}
      <Card style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#fff0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FaUser size={14} color="#e74c3c" />
            </div>
            <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>Client Information</h5>
          </div>
          <Button variant="link" size="sm" style={{ fontSize: '12px', color: '#6c5ce7' }} onClick={() => showNotification('Opening all clients...')}>View All</Button>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {clients.map(client => (
            <Button key={client.id} variant="outline-secondary" size="sm" style={{ fontSize: '12px', minWidth: '120px' }} onClick={() => openModal('client', client)}>{client.name}</Button>
          ))}
        </div>
      </Card>

      {/* AI Insights */}
      <Card style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e9ecef', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: '#fff0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FaUser size={14} color="#e74c3c" />
            </div>
            <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#2d3436' }}>AI Insights & Recommendations</h5>
          </div>
          <Button variant="link" size="sm" style={{ fontSize: '12px', color: '#6c5ce7' }} onClick={() => showNotification('Opening all insights...')}>View All</Button>
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {insights.map(insight => (
            <div key={insight.id} style={{ flex: 1, minWidth: '280px', padding: '12px', borderRadius: '8px', border: '1px solid #e9ecef', backgroundColor: '#fafafa', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: insight.icon.props.color === '#e74c3c' ? '#fff0f0' : insight.icon.props.color === '#2ecc71' ? '#e8f5e8' : '#f0f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {insight.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#2d3436' }}>{insight.title}</div>
                  <Badge bg={insight.status === 'HIGH' ? 'danger' : insight.status === 'MEDIUM' ? 'success' : 'primary'} style={{ fontSize: '10px' }}>{insight.status}</Badge>
                </div>
                <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '8px' }}>{insight.description}</div>
                <Button variant="link" size="sm" style={{ fontSize: '12px', color: '#6c5ce7' }} onClick={() => openModal('insight', insight)}>{insight.action}</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Universal Modal */}
      <Modal show={showModal} onHide={closeModal} centered>
        {renderModalContent()}
      </Modal>
    </div>
  );
};

export default SalesManagerOverview;