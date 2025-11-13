import React, { useState } from 'react';
import { Modal, Button, Form, Table, Alert, Card, Row, Col, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const BookkeeperDashboard = () => {
  // State for modals
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Form states
  const [form, setForm] = useState({
    client: '',
    amount: '',
    dueDate: '',
    description: '',
    invoiceId: '',
    paymentDate: '',
    paymentMethod: '',
    vendor: '',
    expenseDate: '',
    category: '',
    reportType: 'financial-summary',
    startDate: '',
    endDate: ''
  });

  // Sample data
  const overdueInvoices = [
    { id: 'INV-001', client: 'Acme Corp', amount: '$12,500', dueDate: '2023-05-15', daysOverdue: 25 },
    { id: 'INV-002', client: 'Tech Solutions', amount: '$8,750', dueDate: '2023-05-20', daysOverdue: 20 },
    { id: 'INV-003', client: 'Global Industries', amount: '$15,000', dueDate: '2023-05-22', daysOverdue: 18 },
  ];

  const billsDue = [
    { id: 'BILL-001', vendor: 'Office Supplies Co', amount: '$2,500', dueDate: '2023-06-15' },
    { id: 'BILL-002', vendor: 'Utility Services', amount: '$1,800', dueDate: '2023-06-16' },
    { id: 'BILL-003', vendor: 'Insurance Provider', amount: '$3,200', dueDate: '2023-06-18' },
    { id: 'BILL-004', vendor: 'Software License', amount: '$950', dueDate: '2023-06-20' },
  ];

  const clients = [
    { id: 1, name: 'Acme Corp', email: 'billing@acme.com', phone: '555-1234', status: 'active' },
    { id: 2, name: 'Tech Solutions', email: 'accounts@techsolutions.com', phone: '555-5678', status: 'active' },
    { id: 3, name: 'Global Industries', email: 'finance@globalind.com', phone: '555-9012', status: 'active' },
    { id: 4, name: 'Retail Partners', email: 'accounts@retailpartners.com', phone: '555-3456', status: 'active' },
    { id: 5, name: 'Construction Co', email: 'billing@constructionco.com', phone: '555-7890', status: 'active' },
    { id: 6, name: 'Service Providers', email: 'accounts@serviceproviders.com', phone: '555-2345', status: 'active' },
  ];

  const clientItems = [
    { title: 'Sales Deposit', description: 'Track all client sales deposits and their status' },
    { title: 'Client Name', description: 'Manage client information and contact details' },
    { title: 'Procurement', description: 'Monitor procurement orders and vendor payments' },
    { title: 'Title 4', description: 'Description for Title 4 functionality' },
    { title: 'Title 5', description: 'Description for Title 5 functionality' },
    { title: 'Title 6', description: 'Description for Title 6 functionality' },
  ];

  const aiInsights = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
      category: 'HIGH',
      text: 'Weather conditions may impact concrete',
      action: 'View Details',
      details: 'Heavy rain expected next week may delay concrete pouring for Project X.'
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 16V8"/></svg>,
      category: 'MEDIUM',
      text: '$245k in client deposits expected',
      action: 'Process',
      details: 'Three major clients have indicated they will be making deposits totaling $245k.'
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
      category: 'NEW',
      text: 'Tax deadline approaching',
      action: 'View Details',
      details: 'Quarterly tax payments are due by end of this month. Estimated amount: $42,500.'
    },
  ];

  // Event handlers
  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalType('');
    setSelectedItem(null);
    resetForm();
  };

  const resetForm = () => {
    setForm({
      client: '',
      amount: '',
      dueDate: '',
      description: '',
      invoiceId: '',
      paymentDate: '',
      paymentMethod: '',
      vendor: '',
      expenseDate: '',
      category: '',
      reportType: 'financial-summary',
      startDate: '',
      endDate: ''
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`${modalType} completed successfully!`);
    handleCloseModal();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Render modal content based on type
  const renderModalContent = () => {
    switch(modalType) {
      case 'clientitem':
        return (
          <>
            <h4>{selectedItem?.title}</h4>
            <p>{selectedItem?.description}</p>
            <div className="d-flex justify-content-end mt-3">
              <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
              <Button variant="primary" className="ms-2">Edit</Button>
            </div>
          </>
        );
      
      case 'createinvoice':
        return (
          <Form onSubmit={handleFormSubmit}>
            <Form.Group className="mb-3" controlId="client">
              <Form.Label>Client Name</Form.Label>
              <Form.Select name="client" value={form.client} onChange={handleInputChange} required>
                <option value="">Select a client...</option>
                {clients.map(client => (
                  <option key={client.id} value={client.name}>{client.name}</option>
                ))}
              </Form.Select>
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="amount">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="number" name="amount" placeholder="Enter amount" value={form.amount} onChange={handleInputChange} required />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="dueDate">
              <Form.Label>Due Date</Form.Label>
              <Form.Control type="date" name="dueDate" value={form.dueDate} onChange={handleInputChange} required />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="description">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} name="description" placeholder="Enter invoice description" value={form.description} onChange={handleInputChange} />
            </Form.Group>
            
            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={handleCloseModal}>Cancel</Button>
              <Button variant="primary" type="submit">Create Invoice</Button>
            </div>
          </Form>
        );
      
      case 'recordpayment':
        return (
          <Form onSubmit={handleFormSubmit}>
            <Form.Group className="mb-3" controlId="invoiceId">
              <Form.Label>Invoice ID</Form.Label>
              <Form.Select name="invoiceId" value={form.invoiceId} onChange={handleInputChange} required>
                <option value="">Select an invoice...</option>
                {overdueInvoices.map(invoice => (
                  <option key={invoice.id} value={invoice.id}>{invoice.id} - {invoice.client}</option>
                ))}
              </Form.Select>
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="amount">
              <Form.Label>Payment Amount</Form.Label>
              <Form.Control type="number" name="amount" placeholder="Enter payment amount" value={form.amount} onChange={handleInputChange} required />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="paymentDate">
              <Form.Label>Payment Date</Form.Label>
              <Form.Control type="date" name="paymentDate" value={form.paymentDate} onChange={handleInputChange} required />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="paymentMethod">
              <Form.Label>Payment Method</Form.Label>
              <Form.Select name="paymentMethod" value={form.paymentMethod} onChange={handleInputChange} required>
                <option value="">Select payment method...</option>
                <option value="cash">Cash</option>
                <option value="check">Check</option>
                <option value="credit-card">Credit Card</option>
                <option value="bank-transfer">Bank Transfer</option>
              </Form.Select>
            </Form.Group>
            
            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={handleCloseModal}>Cancel</Button>
              <Button variant="primary" type="submit">Record Payment</Button>
            </div>
          </Form>
        );
      
      case 'addexpense':
        return (
          <Form onSubmit={handleFormSubmit}>
            <Form.Group className="mb-3" controlId="vendor">
              <Form.Label>Vendor Name</Form.Label>
              <Form.Control type="text" name="vendor" placeholder="Enter vendor name" value={form.vendor} onChange={handleInputChange} required />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="amount">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="number" name="amount" placeholder="Enter expense amount" value={form.amount} onChange={handleInputChange} required />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="expenseDate">
              <Form.Label>Expense Date</Form.Label>
              <Form.Control type="date" name="expenseDate" value={form.expenseDate} onChange={handleInputChange} required />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="category">
              <Form.Label>Category</Form.Label>
              <Form.Select name="category" value={form.category} onChange={handleInputChange} required>
                <option value="">Select category...</option>
                <option value="office-supplies">Office Supplies</option>
                <option value="utilities">Utilities</option>
                <option value="rent">Rent</option>
                <option value="travel">Travel</option>
              </Form.Select>
            </Form.Group>
            
            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={handleCloseModal}>Cancel</Button>
              <Button variant="primary" type="submit">Add Expense</Button>
            </div>
          </Form>
        );
      
      case 'generatereport':
        return (
          <Form onSubmit={handleFormSubmit}>
            <Form.Group className="mb-3" controlId="reportType">
              <Form.Label>Report Type</Form.Label>
              <Form.Select name="reportType" value={form.reportType} onChange={handleInputChange}>
                <option value="financial-summary">Financial Summary</option>
                <option value="profit-loss">Profit & Loss Statement</option>
                <option value="cash-flow">Cash Flow Statement</option>
              </Form.Select>
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="startDate">
              <Form.Label>Start Date</Form.Label>
              <Form.Control type="date" name="startDate" value={form.startDate} onChange={handleInputChange} />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="endDate">
              <Form.Label>End Date</Form.Label>
              <Form.Control type="date" name="endDate" value={form.endDate} onChange={handleInputChange} />
            </Form.Group>
            
            <div className="d-flex justify-content-end">
              <Button variant="secondary" className="me-2" onClick={handleCloseModal}>Cancel</Button>
              <Button variant="primary" type="submit">Generate Report</Button>
            </div>
          </Form>
        );
      
      case 'manageclients':
      case 'allclients':
        return (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <Form.Control type="text" placeholder="Search clients..." style={{width: '300px'}} />
              <Button variant="primary">Add New Client</Button>
            </div>
            
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id}>
                    <td>{client.name}</td>
                    <td>{client.email}</td>
                    <td>{client.phone}</td>
                    <td>
                      <Badge bg={client.status === 'active' ? 'success' : 'secondary'}>
                        {client.status}
                      </Badge>
                    </td>
                    <td>
                      <Button variant="primary" size="sm" className="me-1">Edit</Button>
                      <Button variant="info" size="sm" className="me-1">View</Button>
                      <Button variant="danger" size="sm">Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </>
        );
      
      case 'overdue':
        return (
          <>
            <Alert variant="danger">
              You have {overdueInvoices.length} overdue invoices with a total amount of ${overdueInvoices.reduce((sum, inv) => sum + parseFloat(inv.amount.replace('$', '').replace(',', '')), 0).toLocaleString()}. Immediate action required.
            </Alert>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Invoice #</th>
                  <th>Client</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Days Overdue</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {overdueInvoices.map((invoice) => (
                  <tr key={invoice.id}>
                    <td>{invoice.id}</td>
                    <td>{invoice.client}</td>
                    <td>{invoice.amount}</td>
                    <td>{invoice.dueDate}</td>
                    <td>{invoice.daysOverdue}</td>
                    <td>
                      <Button variant="primary" size="sm" className="me-1" onClick={() => alert(`Send reminder for ${invoice.id}`)}>Send Reminder</Button>
                      <Button variant="success" size="sm" onClick={() => alert(`Record payment for ${invoice.id}`)}>Record Payment</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="d-flex justify-content-end mt-3">
              <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
              <Button variant="primary" onClick={() => alert('Sending reminders to all overdue invoices')}>Send Reminders to All</Button>
            </div>
          </>
        );
      
      case 'bills':
        return (
          <>
            <Alert variant="warning">
              You have {billsDue.length} bills due this week with a total amount of ${billsDue.reduce((sum, bill) => sum + parseFloat(bill.amount.replace('$', '').replace(',', '')), 0).toLocaleString()}.
            </Alert>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Bill #</th>
                  <th>Vendor</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {billsDue.map((bill) => (
                  <tr key={bill.id}>
                    <td>{bill.id}</td>
                    <td>{bill.vendor}</td>
                    <td>{bill.amount}</td>
                    <td>{bill.dueDate}</td>
                    <td>
                      <Button variant="primary" size="sm" className="me-1" onClick={() => alert(`Schedule payment for ${bill.id}`)}>Schedule</Button>
                      <Button variant="success" size="sm" onClick={() => alert(`Pay now for ${bill.id}`)}>Pay Now</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="d-flex justify-content-end mt-3">
              <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
              <Button variant="primary" onClick={() => alert('Scheduling payments for all bills')}>Schedule All Payments</Button>
            </div>
          </>
        );
      
      case 'reconcile':
        return (
          <>
            <Alert variant="info">
              Payroll account needs reconciliation. Last reconciliation: May 15, 2023
            </Alert>
            <h5>Recent Transactions</h5>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2023-06-10</td>
                  <td>Payroll Processing</td>
                  <td>-$45,230</td>
                  <td><Badge bg="warning">Unmatched</Badge></td>
                  <td><Button variant="primary" size="sm" onClick={() => alert('Matching transaction')}>Match</Button></td>
                </tr>
                <tr>
                  <td>2023-06-09</td>
                  <td>Client Payment - INV-001</td>
                  <td>$12,500</td>
                  <td><Badge bg="success">Matched</Badge></td>
                  <td><Button variant="secondary" size="sm" disabled>Matched</Button></td>
                </tr>
                <tr>
                  <td>2023-06-08</td>
                  <td>Office Supplies Purchase</td>
                  <td>-$2,500</td>
                  <td><Badge bg="warning">Unmatched</Badge></td>
                  <td><Button variant="primary" size="sm" onClick={() => alert('Matching transaction')}>Match</Button></td>
                </tr>
              </tbody>
            </Table>
            <div className="d-flex justify-content-end mt-3">
              <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
              <Button variant="primary" onClick={() => alert('Completing bank reconciliation')}>Complete Reconciliation</Button>
            </div>
          </>
        );
      
      case 'allinsights':
        return (
          <Row>
            {aiInsights.map((item, i) => (
              <Col md={6} key={i} className="mb-3">
                <Card className="h-100">
                  <Card.Body className="d-flex align-items-center">
                    <div className="me-3" style={{ 
                      backgroundColor: item.category === 'HIGH' ? '#fee2e2' : item.category === 'MEDIUM' ? '#dcfce7' : '#dbeafe',
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {item.icon}
                    </div>
                    <div className="flex-grow-1">
                      <Badge bg={item.category === 'HIGH' ? 'danger' : item.category === 'MEDIUM' ? 'success' : 'primary'} className="mb-2">
                        {item.category}
                      </Badge>
                      <div>{item.text}</div>
                      <a href="#" className="text-primary text-decoration-none" onClick={(e) => { 
                        e.preventDefault(); 
                        handleOpenModal('insightdetails', item);
                      }}>{item.action}</a>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        );
      
      case 'insightdetails':
        return (
          <>
            <div className="d-flex align-items-center mb-3">
              <div className="me-3" style={{ 
                backgroundColor: selectedItem?.category === 'HIGH' ? '#fee2e2' : selectedItem?.category === 'MEDIUM' ? '#dcfce7' : '#dbeafe',
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {selectedItem?.icon}
              </div>
              <div>
                <Badge bg={selectedItem?.category === 'HIGH' ? 'danger' : selectedItem?.category === 'MEDIUM' ? 'success' : 'primary'} className="mb-2">
                  {selectedItem?.category}
                </Badge>
                <h5 className="mt-1">{selectedItem?.text}</h5>
              </div>
            </div>
            <p>{selectedItem?.details}</p>
            <div className="d-flex justify-content-end mt-3">
              <Button variant="secondary" className="me-2" onClick={handleCloseModal}>Close</Button>
              <Button variant="primary" onClick={() => {
                alert(`${selectedItem?.action} completed`);
                handleCloseModal();
              }}>{selectedItem?.action}</Button>
            </div>
          </>
        );
      
      default:
        return null;
    }
  };

  // Get modal title based on type
  const getModalTitle = () => {
    switch(modalType) {
      case 'clientitem': return selectedItem?.title;
      case 'createinvoice': return 'Create New Invoice';
      case 'recordpayment': return 'Record Payment';
      case 'addexpense': return 'Add Expense';
      case 'generatereport': return 'Generate Report';
      case 'manageclients': 
      case 'allclients': return 'Manage Clients';
      case 'overdue': return 'Overdue Invoices';
      case 'bills': return 'Bills Due This Week';
      case 'reconcile': return 'Bank Reconciliation';
      case 'allinsights': return 'All AI Insights & Recommendations';
      case 'insightdetails': return 'AI Insight Details';
      default: return '';
    }
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      {/* Header */}
      <div className="mb-5">
        <h1 className="fw-bold mb-4">Bookkeeper Dashboard</h1>
        <Row>
          {[
              { label: 'Outstanding AR', value: '$72,250', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 0 1 0 7H9"/></svg> },
              { label: 'Overdue Invoices', value: '8', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
              { label: 'Pending Bills', value: '15', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg> },
              { label: 'Cash on Hand', value: '$158,750', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 0 1 0 7H9"/></svg> },
              { label: 'Monthly Revenue', value: '$420,000', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 0 7h5a3.5 3.5 0 0 0 1 0 7H9"/></svg> },
              { label: 'Monthly Expenses', value: '$185,000', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 0 7h5a3.5 3.5 0 0 0 1 0 7H9"/></svg> },
          ].map((m, i) => (
            <Col md={4} key={i} className="mb-4">
              <Card className="h-100 text-center">
                <Card.Body>
                  <div className="mb-3">
                    {m.icon()}
                  </div>
                  <div className="text-uppercase text-secondary small fw-semibold">{m.label}</div>
                  <div className="fs-4 fw-bold">{m.value}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Main Content */}
      <Row>
        <Col md={6}>
          {/* Priority Items */}
          <Card className="mb-5">
            <Card.Header as="h2" className="fs-5 fw-semibold">Priority Items</Card.Header>
            <Card.Body className="p-0">
              {[
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>,
                    title: '8 Overdue Invoices, Total: $72,250',
                    desc: 'Action needed',
                    color: '#ef4444',
                    action: () => handleOpenModal('overdue')
                  },
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14,2 14,8 20,8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10,9 9,9 8,9"/>
                    </svg>,
                    title: 'Bills Due This Week',
                    desc: '4 bills totaling $36,250',
                    color: '#f97316',
                    action: () => handleOpenModal('bills')
                  },
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 0 7h5a3.5 3.5 0 0 0 1 0 7H9"/>
                    </svg>,
                    title: 'Bank Reconciliation',
                    desc: 'Payroll account needs reconciliation',
                    color: '#3b82f6',
                    action: () => handleOpenModal('reconcile')
                  },
              ].map((item, i) => (
                <div key={i} className="d-flex align-items-center p-3 border-start border-4" style={{ borderColor: item.color }}>
                  <div className="me-3 rounded-circle d-flex align-items-center justify-content-center text-white" style={{ 
                    backgroundColor: item.color, 
                    width: '40px', 
                    height: '40px' 
                  }}>
                    {item.icon()}
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">{item.title}</div>
                    <div className="text-secondary small">{item.desc}</div>
                  </div>
                  <Button variant="outline-secondary" size="sm" onClick={item.action}>Review</Button>
                </div>
              ))}
            </Card.Body>
          </Card>

          {/* Quick Actions */}
          <Card>
                  <Card.Header className="d-flex justify-content-between align-items-center">
                    <h2 className="fs-5 fw-semibold mb-3 d-flex align-items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-2-2 2-2 2 2-2 2zm2-8c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z"/>
                      </svg>
                      <span className="ms-2">Client Information</span>
                    </h2>
                    <Button variant="link" className="p-0" onClick={() => handleOpenModal('allclients')}>View All</Button>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      {clientItems.map((item, i) => (
                        <Col md={6} key={i} className="mb-3">
                          <Card className="text-center h-100" onClick={() => handleOpenModal('clientitem', item)}>
                            <Card.Body>
                              <span className="fw-semibold">{item.title}</span>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </Card.Body>
              </Card>
        </Col>

        <Col md={6}>
          {/* Bottom Sections */}
          <Row>
            {/* Client Information */}
            <Col md={12} className="mb-4">
              
                  <Card>
            <Card.Header as="h2" className="fs-5 fw-semibold">Quick Actions</Card.Header>
            <Card.Body className="p-2 cursor-pointer">
              {[
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>, 
                    label: 'Create Invoice', 
                    bg: '#dbeafe', 
                    color: '#1d4ed8', 
                    onClick: () => handleOpenModal('createinvoice') 
                  },
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 16V8"/></svg>, 
                    label: 'Record Payment', 
                    bg: '#dcfce7', 
                    color: '#166534', 
                    onClick: () => handleOpenModal('recordpayment') 
                  },
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2 1-2 1Z"/></svg>, 
                    label: 'Add Expense', 
                    bg: '#ffedd5', 
                    color: '#c2410c', 
                    onClick: () => handleOpenModal('addexpense') 
                  },
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>, 
                    label: 'Generate Report', 
                    bg: '#ede9fe', 
                    color: '#4c1d95', 
                    onClick: () => handleOpenModal('generatereport') 
                  },
                  { 
                    icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M23 21v-2a4 4 0 0 0-4-4"/><circle cx="16.5" cy="7" r="4"/></svg>, 
                    label: 'Manage Clients', 
                    bg: '#fce7f3', 
                    color: '#be185d', 
                    onClick: () => handleOpenModal('manageclients') 
                  },
              ].map((a, i) => (
                <div 
                  key={i} 
                  className="d-flex align-items-center p-3 mb-2 rounded" 
                  style={{ backgroundColor: a.bg, color: a.color }}
                  onClick={a.onClick}
                >
                  {a.icon()}
                  <span className="ms-3">{a.label}</span>
                </div>
              ))}
            </Card.Body>
          </Card>
            </Col>
            

            {/* AI Insights */}
            <Col md={12}>
              <Card>
                  <Card.Header className="d-flex justify-content-between align-items-center">
                    <h2 className="fs-5 fw-semibold mb-0 d-flex align-items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9.669 11.669L12 14l2.331-2.331M12 22c6.627 0 12-5.373 12-12S18.627 2 12 2s-12 5.373-12 12 5.373 12 12 12z"/>
                      </svg>
                      <span className="ms-2">AI Insights & Recommendations</span>
                    </h2>
                    <Button variant="link" className="p-0" onClick={() => handleOpenModal('allinsights')}>View All</Button>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      {aiInsights.map((item, i) => (
                        <Col md={12} key={i} className="mb-3">
                          <Card className="h-100">
                            <Card.Body className="d-flex align-items-center">
                              <div className="me-3" style={{ 
                                backgroundColor: item.category === 'HIGH' ? '#fee2e2' : item.category === 'MEDIUM' ? '#dcfce7' : '#dbeafe',
                                width: '32px',
                                height: '32px',
                                borderRadius: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}>
                                {item.icon}
                              </div>
                              <div className="flex-grow-1">
                                <Badge bg={item.category === 'HIGH' ? 'danger' : item.category === 'MEDIUM' ? 'success' : 'primary'} className="mb-2">
                                  {item.category}
                                </Badge>
                                <div>{item.text}</div>
                                <a href="#" className="text-primary text-decoration-none" onClick={(e) => { 
                                  e.preventDefault(); 
                                  handleOpenModal('insightdetails', item);
                                }}>{item.action}</a>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Universal Modal */}
      <Modal 
        show={showModal} 
        onHide={handleCloseModal} 
        centered 
        size={modalType === 'manageclients' || modalType === 'overdue' || modalType === 'bills' || modalType === 'reconcile' || modalType === 'allclients' || modalType === 'allinsights' ? 'lg' : 'md'}
      >
        <Modal.Header closeButton>
          <Modal.Title>{getModalTitle()}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {renderModalContent()}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default BookkeeperDashboard;