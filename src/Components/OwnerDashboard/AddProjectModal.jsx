// AddProjectModal.jsx
import React, { useState, useRef } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const AddProjectModal = ({ show, onHide }) => {
  const [formData, setFormData] = useState({
    contractNumber: '',
    contractDate: '',
    city: '',
    projectName: '',
    municipalAddress: '',
    block: '',
    lot: '',
    plan: '',
    firmPossessionDate: '',
    builderSignatureDate: '',
    purchaserAgreementReceiptDate1: '',
    purchaserAgreementReceiptDate2: '',
    purchaserName: '',
    address: '',
    emailAddress: '',
    phoneNumber: '',
    currentOccupation: '',
    idTypeNumber: '',
    realtorName: '',
    realtorPhone: '',
    realtorEmail: '',
    lawyerName: '',
    lawyerPhone: '',
    lawyerEmail: '',
    baseSellingPrice: '',
    onSigning: '',
    extraSelections: '',
    onRemovalOfCondition: '',
    gst5Percent: '$0',
    lessGstRebate: '',
    byClosingDate: '',
    byClosingValue: '',
    totalPurchasePrice: '$0',
    balanceOnClosing: '$0',
    purchaserDate: '',
    purchaserCondition: '',
    builderConditionDate: '',
    builderCondition: '',
    budget: '',
    allowance: '',
    projectManager: '',
    client: '',
    deadline: '',
  });

  const purchaserDateRef = useRef(null);
  const builderConditionDateRef = useRef(null);

  const handleAddPurchaser = () => {
    if (purchaserDateRef.current) {
      purchaserDateRef.current.setOpen(true);
    }
  };

  const handleAddBuilder = () => {
    if (builderConditionDateRef.current) {
      builderConditionDateRef.current.setOpen(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" centered>
      <Modal.Header closeButton>
        <Modal.Title style={{ color: '#1A1A1A', fontSize: '20px', fontWeight: '700' }}>
          Add Project
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-4">
        <Form onSubmit={handleSubmit}>
          {/* PROPERTY & CONTRACT SECTION */}
          <h6 className="mb-3" style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>
            PROPERTY & CONTRACT
          </h6>
          <Row className="g-3 mb-3">
            <Col md={3}>
              <Form.Group controlId="contractNumber">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Contract Number
                </Form.Label>
                <Form.Control
                  type="text"
                  name="contractNumber"
                  value={formData.contractNumber}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="contractDate">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Contract Date
                </Form.Label>
                <Form.Control
                  type="text"
                  name="contractDate"
                  value={formData.contractDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="city">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  City
                </Form.Label>
                <Form.Control type="text" name="city" value={formData.city} onChange={handleChange} />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="projectName">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Project Name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleChange}
                  style={{ border: '1px solid #dc3545' }}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={12}>
              <Form.Group controlId="municipalAddress">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Municipal Address
                </Form.Label>
                <Form.Control
                  type="text"
                  name="municipalAddress"
                  value={formData.municipalAddress}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={4}>
              <Form.Group controlId="block">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Block
                </Form.Label>
                <Form.Control type="text" name="block" value={formData.block} onChange={handleChange} />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="lot">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Lot
                </Form.Label>
                <Form.Control type="text" name="lot" value={formData.lot} onChange={handleChange} />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="plan">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Plan
                </Form.Label>
                <Form.Control type="text" name="plan" value={formData.plan} onChange={handleChange} />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={3}>
              <Form.Group controlId="firmPossessionDate">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Firm Possession Date
                </Form.Label>
                <Form.Control
                  type="text"
                  name="firmPossessionDate"
                  value={formData.firmPossessionDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="builderSignatureDate">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Builder Signature Date
                </Form.Label>
                <Form.Control
                  type="text"
                  name="builderSignatureDate"
                  value={formData.builderSignatureDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="purchaserAgreementReceiptDate1">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Purchaser Agreement Receipt Date
                </Form.Label>
                <Form.Control
                  type="text"
                  name="purchaserAgreementReceiptDate1"
                  value={formData.purchaserAgreementReceiptDate1}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="purchaserAgreementReceiptDate2">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Purchaser Agreement Receipt Date
                </Form.Label>
                <Form.Control
                  type="text"
                  name="purchaserAgreementReceiptDate2"
                  value={formData.purchaserAgreementReceiptDate2}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* PURCHASERS INFORMATION SECTION */}
          <h6 className="mb-3 mt-4" style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>
            PURCHASERS INFORMATION
          </h6>
          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Group controlId="purchaserName">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Purchaser Name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="purchaserName"
                  value={formData.purchaserName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="address">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Address
                </Form.Label>
                <Form.Control type="text" name="address" value={formData.address} onChange={handleChange} />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={3}>
              <Form.Group controlId="emailAddress">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Email Address
                </Form.Label>
                <Form.Control
                  type="email"
                  name="emailAddress"
                  value={formData.emailAddress}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="phoneNumber">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Phone Number
                </Form.Label>
                <Form.Control
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="currentOccupation">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Current Occupation
                </Form.Label>
                <Form.Control
                  type="text"
                  name="currentOccupation"
                  value={formData.currentOccupation}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="idTypeNumber">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  ID Type & Number
                </Form.Label>
                <Form.Control
                  type="text"
                  name="idTypeNumber"
                  value={formData.idTypeNumber}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Realtor's Section */}
          <h6 style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>Realtor's</h6>
          <Row className="g-3 mb-3">
            <Col md={4}>
              <Form.Group controlId="realtorName">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="realtorName"
                  value={formData.realtorName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="realtorPhone">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Phone
                </Form.Label>
                <Form.Control
                  type="text"
                  name="realtorPhone"
                  value={formData.realtorPhone}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="realtorEmail">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Email
                </Form.Label>
                <Form.Control
                  type="email"
                  name="realtorEmail"
                  value={formData.realtorEmail}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Lawyer's Section */}
          <h6 style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>Lawyer's</h6>
          <Row className="g-3 mb-3">
            <Col md={4}>
              <Form.Group controlId="lawyerName">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="lawyerName"
                  value={formData.lawyerName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="lawyerPhone">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Phone
                </Form.Label>
                <Form.Control
                  type="text"
                  name="lawyerPhone"
                  value={formData.lawyerPhone}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="lawyerEmail">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Email
                </Form.Label>
                <Form.Control
                  type="email"
                  name="lawyerEmail"
                  value={formData.lawyerEmail}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* SALE PRICE & TERMS OF PAYMENT SECTION */}
          <h6 className="mb-3 mt-4" style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>
            SALE PRICE & TERMS OF PAYMENT
          </h6>
          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Group controlId="baseSellingPrice">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Base Selling Price
                </Form.Label>
                <Form.Control
                  type="text"
                  name="baseSellingPrice"
                  value={formData.baseSellingPrice}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="onSigning">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  On Signing
                </Form.Label>
                <Form.Control type="text" name="onSigning" value={formData.onSigning} onChange={handleChange} />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Group controlId="extraSelections">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Extra Selections
                </Form.Label>
                <Form.Control
                  type="text"
                  name="extraSelections"
                  value={formData.extraSelections}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="onRemovalOfCondition">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  On removal of condition
                </Form.Label>
                <Form.Control
                  type="text"
                  name="onRemovalOfCondition"
                  value={formData.onRemovalOfCondition}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Group controlId="gst5Percent">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  GST 5%
                </Form.Label>
                <Form.Control
                  type="text"
                  name="gst5Percent"
                  value={formData.gst5Percent}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="lessGstRebate">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  *Less GST Rebate
                </Form.Label>
                <Form.Control
                  type="text"
                  name="lessGstRebate"
                  value={formData.lessGstRebate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={4}>
              <Form.Group controlId="byClosingDate">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  By Closing Date
                </Form.Label>
                <Form.Control
                  type="text"
                  name="byClosingDate"
                  value={formData.byClosingDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="byClosingValue">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  By Closing Value
                </Form.Label>
                <Form.Control
                  type="text"
                  name="byClosingValue"
                  value={formData.byClosingValue}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={4} className="d-flex align-items-end">
              <Button variant="warning" className="fw-bold">
                Add
              </Button>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Group controlId="totalPurchasePrice">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Total Purchase Price
                </Form.Label>
                <Form.Control
                  type="text"
                  name="totalPurchasePrice"
                  value={formData.totalPurchasePrice}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="balanceOnClosing">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Balance on Closing
                </Form.Label>
                <Form.Control
                  type="text"
                  name="balanceOnClosing"
                  value={formData.balanceOnClosing}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* PURCHASER & BUILDER CONDITIONS SECTION */}
          <h6 className="mb-3 mt-4" style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>
            Purchaser & Builder Conditions
          </h6>

          {/* Purchaser Conditions */}
          <h6 style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>Purchaser Conditions</h6>
          <Row className="g-3 mb-3">
            <Col md={4}>
              <Form.Group controlId="purchaserDate">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Purchaser Date
                </Form.Label>
                <DatePicker
                  ref={purchaserDateRef}
                  selected={formData.purchaserDate ? new Date(formData.purchaserDate) : null}
                  onChange={(date) =>
                    setFormData((prev) => ({
                      ...prev,
                      purchaserDate: date ? date.toISOString().split('T')[0] : '',
                    }))
                  }
                  dateFormat="yyyy-MM-dd"
                  className="form-control"
                  placeholderText="Select date"
                  popperPlacement="bottom-start"
                  style={{ border: '1px solid #dc3545' }}
                  popperModifiers={[
                    {
                      name: 'preventOverflow',
                      enabled: true,
                      options: {
                        altAxis: false,
                        altBoundary: true,
                        tether: true,
                        tetherOffset: 1,
                      },
                    },
                  ]}
                  popperContainer={({ children }) => (
                    <div style={{ zIndex: 9999, position: 'relative' }}>{children}</div>
                  )}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="purchaserCondition">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Purchaser Condition
                </Form.Label>
                <Form.Control
                  type="text"
                  name="purchaserCondition"
                  value={formData.purchaserCondition}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={2} className="d-flex align-items-end">
              <Button
                variant="warning"
                className="fw-bold"
                onClick={handleAddPurchaser}
                style={{ background: '#fffde7', color: '#000', border: '1px solid #ffeb3b', opacity: "0.5" }}
              >
                Add
              </Button>
            </Col>
          </Row>

          {/* Builder Conditions */}
          <h6 style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>Builder Conditions</h6>
          <Row className="g-3 mb-3">
            <Col md={4}>
              <Form.Group controlId="builderConditionDate">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Builder Condition Date
                </Form.Label>
                <DatePicker
                  ref={builderConditionDateRef}
                  selected={formData.builderConditionDate ? new Date(formData.builderConditionDate) : null}
                  onChange={(date) =>
                    setFormData((prev) => ({
                      ...prev,
                      builderConditionDate: date ? date.toISOString().split('T')[0] : '',
                    }))
                  }
                  dateFormat="yyyy-MM-dd"
                  className="form-control"
                  placeholderText="Select date"
                  popperPlacement="bottom-start"
                  style={{ border: '1px solid #dc3545' }}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="builderCondition">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Builder Condition
                </Form.Label>
                <Form.Control
                  type="text"
                  name="builderCondition"
                  value={formData.builderCondition}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={2} className="d-flex align-items-end">
              <Button
                variant="warning"
                className="fw-bold"
                onClick={handleAddBuilder}
                style={{ background: '#fffde7', color: '#000', border: '1px solid #ffeb3b', opacity: "0.5" }}
              >
                Add
              </Button>
            </Col>
          </Row>

          {/* GENERAL INFORMATION SECTION */}
          <h6 style={{ color: '#1A1A1A', fontSize: '16px', fontWeight: '700' }}>General Information</h6>
          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Group controlId="budget">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Budget
                </Form.Label>
                <Form.Control
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  style={{ border: '1px solid #dc3545' }}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="allowance">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Allowance
                </Form.Label>
                <Form.Control
                  type="text"
                  name="allowance"
                  value={formData.allowance}
                  onChange={handleChange}
                  style={{ border: '1px solid #dc3545' }}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={4}>
              <Form.Group controlId="projectManager">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Project Manager
                </Form.Label>
                <Form.Select name="projectManager" value={formData.projectManager} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="udbhav">udbhav</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="client">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Client
                </Form.Label>
                <Form.Control
                  type="text"
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  style={{ border: '1px solid #dc3545' }}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="deadline">
                <Form.Label style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: '700' }}>
                  Deadline
                </Form.Label>
                <Form.Control
                  type="text"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  style={{ border: '1px solid #dc3545' }}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Submit Button */}
          <div className="d-flex justify-content-center mt-4">
            <Button
              variant="warning"
              type="submit"
              className="fw-bold"
              style={{ background: '#fffde7', color: '#000', border: '1px solid #ffeb3b', opacity: "0.5" }}
            >
              Submit
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddProjectModal;