// EditChangeOrderModal.jsx
import React from 'react';
import { Modal, Button, Form, Container } from 'react-bootstrap';

const EditChangeOrderModal = ({ show, onHide, order }) => {
  // You can replace this with real form state management (useState + onChange)
  const [formData, setFormData] = React.useState({
    title: order?.description || '',
    budget: order?.amount?.replace('$', '') || '',
    schedule: order?.requestedDate || '',
    status: order?.status || 'Requested',
    description: order?.description || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting edited change order:', formData);
    // TODO: Send to API or update parent state
    onHide(); // Close modal after submit
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      backdrop="static"
      keyboard={false}
      className="edit-change-order-modal"
    >
      <Modal.Header
        className="px-4 py-3"
        style={{
          backgroundColor: '#f8f9fa',
          borderBottom: '1px solid #e9ecef',
        }}
      >
        <Modal.Title className="h6 fw-bold text-dark">Change Order</Modal.Title>
        <Button
          variant="link"
          className="text-muted p-0"
          style={{ fontSize: '1.5rem', lineHeight: 1 }}
          onClick={onHide}
        >
          &times;
        </Button>
      </Modal.Header>

      <Modal.Body
        className="px-4 py-3"
        style={{
          maxHeight: '70vh',
          overflowY: 'auto',
        }}
      >
        <Form onSubmit={handleSubmit}>
          <Container fluid>
            {/* Title, Budget, Schedule in one row */}
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <Form.Label className="fw-medium">Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter title"
                  className="border rounded"
                />
              </div>
              <div className="col-md-4">
                <Form.Label className="fw-medium">Budget</Form.Label>
                <Form.Control
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="$0.00"
                  className="border rounded"
                />
              </div>
              <div className="col-md-4">
                <Form.Label className="fw-medium">Schedule</Form.Label>
                <Form.Control
                  type="text"
                  name="schedule"
                  value={formData.schedule}
                  onChange={handleChange}
                  placeholder="MM/DD/YYYY"
                  className="border rounded"
                />
              </div>
            </div>

            {/* Status Dropdown */}
            <div className="mb-3">
              <Form.Label className="fw-medium">Status</Form.Label>
              <Form.Select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="border rounded"
              >
                <option value="Requested">Requested</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Completed">Completed</option>
              </Form.Select>
            </div>

            {/* Description */}
            <div className="mb-3">
              <Form.Label className="fw-medium">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter details..."
                className="border rounded"
              />
            </div>

            {/* Submit Button */}
            <div className="d-flex justify-content-center mt-4">
              <Button
                type="submit"
                variant="warning"
                size="sm"
                className="px-4 py-2 fw-bold"
                style={{
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  boxShadow: '0 2px 4px rgba(255,193,7,0.3)',
                }}
              >
                Submit
              </Button>
            </div>
          </Container>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EditChangeOrderModal;