// ChangedOrderModal.jsx
import React, { useState } from 'react';
import { Modal, Button, Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPencil } from '@fortawesome/free-solid-svg-icons';
import EditChangeOrderModal from './EditChangeOrderModal'; // 👈 NEW IMPORT

const ChangedOrderModal = ({ show, onHide }) => {
  const [editingOrder, setEditingOrder] = useState(null); // Track which order is being edited

  const changeOrders = [
    {
      id: 1,
      amount: "$1,234.00",
      description: "wqertrr",
      status: "Requested",
      requestedBy: "Test1234",
      requestedDate: "November 10, 2025",
      createdBy: "Admin"
    },
    {
      id: 2,
      amount: "$123,456.00",
      description: "Test",
      status: "Requested",
      requestedBy: "TestTestTestTest",
      requestedDate: "November 10, 2025",
      createdBy: "Admin"
    },
    {
      id: 3,
      amount: "$2,000,000.00",
      description: "i want house",
      status: "Requested",
      requestedBy: "Test1234",
      requestedDate: "November 29, 2025",
      createdBy: "Admin"
    }
  ];

  const handleEditClick = (order) => {
    setEditingOrder(order);
  };

  const handleCloseEditModal = () => {
    setEditingOrder(null);
  };

  return (
    <>
      <Modal
        show={show}
        onHide={onHide}
        size="lg"
        centered
        backdrop="static"
        keyboard={false}
        className="changed-order-modal"
      >
        <Modal.Header
          className="px-4 py-3"
          style={{
            backgroundColor: '#f8f9fa',
            borderBottom: '1px solid #e9ecef',
          }}
        >
          <Modal.Title className="h6 fw-bold text-dark">Change Orders</Modal.Title>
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
            maxHeight: '60vh',
            overflowY: 'auto',
          }}
        >
          <Container fluid className="px-0">
            {changeOrders.length > 0 ? (
              changeOrders.map((order) => (
                <div
                  key={order.id}
                  className="mb-3 p-3 border rounded"
                  style={{
                    backgroundColor: '#fff',
                    border: '1px solid #e9ecef',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  }}
                >
                  {/* Amount & Status */}
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="fw-bold text-dark mb-0">{order.amount}</h6>
                    <span
                      className="badge bg-light text-primary border border-primary fw-normal"
                      style={{ fontSize: '0.75rem', padding: '0.25em 0.5em' }}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-dark mb-2" style={{ wordBreak: 'break-word' }}>
                    {order.description}
                  </p>

                  {/* Requested By */}
                  <div className="mb-1">
                    <small className="text-muted">Requested By:</small>
                    <div className="fw-medium">{order.requestedBy}</div>
                  </div>

                  {/* Requested Date */}
                  <div className="mb-1">
                    <small className="text-muted">Date:</small>
                    <div className="fw-medium">{order.requestedDate}</div>
                  </div>

                  {/* Created By */}
                  <div className="mb-2">
                    <small className="text-muted">Created By:</small>
                    <div>{order.createdBy}</div>
                  </div>

                  {/* Edit Button */}
                  <div className="d-flex justify-content-end">
                    <Button
                      variant="warning"
                      size="sm"
                      className="d-flex align-items-center gap-1 px-3"
                      style={{ fontWeight: '600', fontSize: '0.875rem' }}
                      onClick={() => handleEditClick(order)} // 👈 OPEN EDIT MODAL
                    >
                      <FontAwesomeIcon icon={faPencil} />
                      Edit
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-muted">
                No change orders yet.
              </div>
            )}
          </Container>
        </Modal.Body>

        <Modal.Footer className="px-4 py-2" style={{ borderTop: '1px solid #e9ecef' }}>
          <Button variant="secondary" size="sm" onClick={onHide}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Change Order Modal */}
      {editingOrder && (
        <EditChangeOrderModal
          show={!!editingOrder}
          onHide={handleCloseEditModal}
          order={editingOrder} // 👈 Pass the selected order to edit
        />
      )}
    </>
  );
};

export default ChangedOrderModal;