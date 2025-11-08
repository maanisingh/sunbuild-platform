// ProjectOverviewPage.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faHome, faDollarSign, faFilePdf, faEdit } from '@fortawesome/free-solid-svg-icons';
import StatementOfAdjustmentsModal from './StatementOfAdjustmentsModal';
import EditSOA from './EditSOA';
const ProjectOverview = ({ project }) => {
  const [showSOAModal, setShowSOAModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const handleOpenEdit = () => setShowEditModal(true);
  const handleCloseEdit = () => setShowEditModal(false);

  // Function to handle saving edited data
  const handleSaveEdit = (editedData) => {
    console.log("Saved edited data:", editedData);
    // You can update your project state here or send to API
  };

  const handleOpenSOA = () => setShowSOAModal(true);
  const handleCloseSOA = () => setShowSOAModal(false);

  // Default fallback data if no project is passed
  const data = project || {
    name: "KasasTest",
    purchaser: {
      name: "dfghjk",
      address: "adsfghyjh",
      phone: "32456778",
      email: "abc@abc.com"
    },
    property: {
      contractNo: "Test-001",
      located: "Kansas",
      municipalAddress: "Teasted Inns lorem ipsum",
      block: "1231"
    },
    sales: {
      baseSellingPrice: "$1,234,546.00",
      gst: "$183,509.55",
      rebate: "$183,509.55",
      totalPrice: "$3,730,244.55"
    }
  };

  return (
    <Container fluid className="py-3" style={{ maxWidth: '1400px' }}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0" style={{ fontSize: '1.3rem' }}>
          Project Overview
        </h4>
        <div className="d-flex gap-2">
          <Button
            variant="warning"
            size="sm"
            className="d-flex align-items-center gap-1"
            style={{
              fontSize: '0.85rem',
              padding: '6px 12px',
              fontWeight: 'bold',
              borderRadius: '6px'
            }}
            onClick={handleOpenSOA}
          >
            <FontAwesomeIcon icon={faFilePdf} /> SOA
          </Button>
          <Button
            variant="warning"
            size="sm"
            className="d-flex align-items-center gap-1"
            style={{
              fontSize: '0.85rem',
              padding: '6px 12px',
              fontWeight: 'bold',
              borderRadius: '6px'
            }}
            onClick={handleOpenEdit}
          >
            <FontAwesomeIcon icon={faEdit} /> Edit
          </Button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="d-flex gap-3 flex-wrap">
        {/* Purchaser Info */}
        <div
          className="flex-grow-1"
          style={{
            minWidth: '300px',
            maxWidth: '350px',
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            padding: '16px',
            backgroundColor: '#fff'
          }}
        >
          <h6 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ fontSize: '0.95rem' }}>
            <FontAwesomeIcon icon={faUser} className="text-primary" style={{ fontSize: '1rem' }} />
            Purchaser Info
          </h6>
          <div style={{ fontSize: '0.875rem' }}>
            <div className="mb-2">
              <strong>Name</strong><br />
              {data.purchaser.name}
            </div>
            <div className="mb-2">
              <strong>Address</strong><br />
              {data.purchaser.address}
            </div>
            <div className="mb-2">
              <strong>Phone</strong><br />
              {data.purchaser.phone}
            </div>
            <div>
              <strong>Email</strong><br />
              {data.purchaser.email}
            </div>
          </div>
        </div>

        {/* Property & Contact Info */}
        <div
          className="flex-grow-1"
          style={{
            minWidth: '300px',
            maxWidth: '350px',
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            padding: '16px',
            backgroundColor: '#fff'
          }}
        >
          <h6 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ fontSize: '0.95rem' }}>
            <FontAwesomeIcon icon={faHome} className="text-primary" style={{ fontSize: '1rem' }} />
            Property & Contact Info
          </h6>
          <div style={{ fontSize: '0.875rem' }}>
            <div className="mb-2">
              <strong>Contract No.</strong><br />
              {data.property.contractNo}
            </div>
            <div className="mb-2">
              <strong>Located</strong><br />
              {data.property.located}
            </div>
            <div className="mb-2">
              <strong>Municipal Address</strong><br />
              {data.property.municipalAddress}
            </div>
            <div>
              <strong>Block</strong><br />
              {data.property.block}
            </div>
          </div>
        </div>

        {/* Sales Info */}
        <div
          className="flex-grow-1"
          style={{
            minWidth: '300px',
            maxWidth: '350px',
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            padding: '16px',
            backgroundColor: '#fff'
          }}
        >
          <h6 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ fontSize: '0.95rem' }}>
            <FontAwesomeIcon icon={faDollarSign} className="text-primary" style={{ fontSize: '1rem' }} />
            Sales Info
          </h6>
          <div style={{ fontSize: '0.875rem' }}>
            <div className="mb-2">
              <strong>Base Selling Price</strong><br />
              {data.sales.baseSellingPrice}
            </div>
            <div className="mb-2">
              <strong>GST 5 %</strong><br />
              {data.sales.gst}
            </div>
            <div className="mb-2">
              <strong>Rebate</strong><br />
              {data.sales.rebate}
            </div>
            <div>
              <strong>Total Price</strong><br />
              {data.sales.totalPrice}
            </div>
          </div>
        </div>
      </div>

      {/* SOA Modal (still a modal — makes sense for print/export view) */}
      <StatementOfAdjustmentsModal show={showSOAModal} onHide={handleCloseSOA} />
      {/* Edit Modal */}
      <EditSOA show={showEditModal} onHide={handleCloseEdit} project={data} onSave={handleSaveEdit} />
    </Container>
  );
};

export default ProjectOverview;