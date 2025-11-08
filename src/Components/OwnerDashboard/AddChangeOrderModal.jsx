// AddChangeOrderModal.jsx
import React, { useState } from 'react';
import { Modal, Form, Button } from 'react-bootstrap';

const AddChangeOrderModal = ({ show, onHide }) => {
  const [title, setTitle] = useState('');
  const [budget, setBudget] = useState('');
  const [schedule, setSchedule] = useState('11/08/2025'); // Default date as per screenshot
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can handle form submission logic here
    console.log({
      title,
      budget,
      schedule,
      description,
    });
    onHide(); // Close modal after submit
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title style={{color: "#1A1A1A", fontSize: "16px", fontWeight: "700"}}>Change Order</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* Title Field */}
            <div className="col-md-4">
              <Form.Label style={{color: "#1A1A1A", fontSize: "14px", fontWeight: "700"}}>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Budget Field */}
            <div className="col-md-4">
              <Form.Label style={{color: "#1A1A1A", fontSize: "14px", fontWeight: "700"}}>Budget</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
              />
            </div>

            {/* Schedule Field */}
            <div className="col-md-4">
              <Form.Label style={{color: "#1A1A1A", fontSize: "14px", fontWeight: "700"}}>Schedule</Form.Label>
              <Form.Control
                style={{color: "#1A1A1A", fontSize: "14px", fontWeight: "400", opacity: "0.5"}}
                type="text"
                placeholder=""
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Description Field */}
          <div className="mt-3">
            <Form.Label style={{color: "#1A1A1A", fontSize: "14px", fontWeight: "700"}}>Description</Form.Label>
            <Form.Control
            style={{color: "#1A1A1A", fontSize: "14px", fontWeight: "400", opacity: "0.5"}}
              as="textarea"
              rows={4}
              placeholder="Type here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="warning" type="submit" onClick={handleSubmit}>
          Submit
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AddChangeOrderModal;