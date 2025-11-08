// EditProjectModal.jsx
import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col, Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

const EditSOA = ({ show, onHide, project, onSave }) => {
  // Initialize form state with project data or defaults
  const [formData, setFormData] = useState({
    name: project?.name || "KasasTest",
    purchaser: {
      name: project?.purchaser?.name || "dfghjk",
      address: project?.purchaser?.address || "adsfghyjh",
      phone: project?.purchaser?.phone || "32456778",
      email: project?.purchaser?.email || "abc@abc.com"
    },
    property: {
      contractNo: project?.property?.contractNo || "Test-001",
      located: project?.property?.located || "Kansas",
      municipalAddress: project?.property?.municipalAddress || "Teasted Inns lorem ipsum",
      block: project?.property?.block || "1231"
    },
    sales: {
      baseSellingPrice: project?.sales?.baseSellingPrice || "$1,234,546.00",
      gst: project?.sales?.gst || "$183,509.55",
      rebate: project?.sales?.rebate || "$183,509.55",
      totalPrice: project?.sales?.totalPrice || "$3,730,244.55"
    },
    // Additional fields from SOA screenshot
    legalDescription: project?.legalDescription || "1, 1231, plan",
    expectedPossessionDate: project?.expectedPossessionDate || "",
    baseHomePrice: project?.baseHomePrice || "$1,234,546.00",
    extraSelectionsAndPromotions: project?.extraSelectionsAndPromotions || "$2,435,645.00",
    subtotal: project?.subtotal || "$3,670,191.00",
    approvedUpgrades: project?.approvedUpgrades || [
      { description: "wqretrr", amount: "$1,234.00" },
      { description: "Test", amount: "$123,456.00" },
      { description: "wqretrr", amount: "$1,234.00" },
      { description: "wqretrr", amount: "$1,234.00" },
      { description: "i want house", amount: "$2,000,000.00" },
      { description: "wqretrr", amount: "$1,234.00" }
    ],
    allowance: project?.allowance || "$1,243,546,546.00",
    subtotalAfterAllowance: project?.subtotalAfterAllowance || "-$1,241,415,686.00",
    totalClosingSalePrice: project?.totalClosingSalePrice || "-$1,237,745,495.00",
    gst5Percent: project?.gst5Percent || "-$61,887,274.75",
    totalSalesPrice: project?.totalSalesPrice || "-$1,299,632,769.75",
    depositsToDate: project?.depositsToDate || "$86,845,679.00",
    cashToClose: project?.cashToClose || "-$1,386,478,448.75"
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [section, field] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle upgrade item changes
  const handleUpgradeChange = (index, field, value) => {
    const updatedUpgrades = [...formData.approvedUpgrades];
    updatedUpgrades[index][field] = value;
    setFormData(prev => ({
      ...prev,
      approvedUpgrades: updatedUpgrades
    }));
  };

  // Add new upgrade item
  const addUpgradeItem = () => {
    setFormData(prev => ({
      ...prev,
      approvedUpgrades: [
        ...prev.approvedUpgrades,
        { description: "", amount: "$0.00" }
      ]
    }));
  };

  // Remove upgrade item
  const removeUpgradeItem = (index) => {
    const updatedUpgrades = formData.approvedUpgrades.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      approvedUpgrades: updatedUpgrades
    }));
  };

  // Handle save
  const handleSave = () => {
    onSave(formData); // Pass edited data back to parent
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" centered>
      <Modal.Header className="bg-light">
        <Modal.Title className="fw-bold">Edit Project</Modal.Title>
        <Button variant="link" onClick={onHide}>
          <FontAwesomeIcon icon={faTimes} />
        </Button>
      </Modal.Header>

      <Modal.Body>
        <Container fluid>
          {/* Header Section */}
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formProjectName">
                <Form.Label>Project Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter project name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formContractNumber">
                <Form.Label>Contract #</Form.Label>
                <Form.Control
                  type="text"
                  name="property.contractNo"
                  value={formData.property.contractNo}
                  onChange={handleChange}
                  placeholder="Enter contract number"
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Purchaser Info */}
          <h6 className="fw-bold mb-3">Purchaser Info</h6>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formBuyerName">
                <Form.Label>Buyer Name</Form.Label>
                <Form.Control
                  type="text"
                  name="purchaser.name"
                  value={formData.purchaser.name}
                  onChange={handleChange}
                  placeholder="Enter buyer name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formBuyerPhone">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="text"
                  name="purchaser.phone"
                  value={formData.purchaser.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formBuyerEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="purchaser.email"
                  value={formData.purchaser.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formMunicipalAddress">
                <Form.Label>Municipal Address</Form.Label>
                <Form.Control
                  type="text"
                  name="property.municipalAddress"
                  value={formData.property.municipalAddress}
                  onChange={handleChange}
                  placeholder="Enter municipal address"
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Property Info */}
          <h6 className="fw-bold mb-3">Property & Contact Info</h6>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formLocated">
                <Form.Label>Located</Form.Label>
                <Form.Control
                  type="text"
                  name="property.located"
                  value={formData.property.located}
                  onChange={handleChange}
                  placeholder="Enter location"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formBlock">
                <Form.Label>Block</Form.Label>
                <Form.Control
                  type="text"
                  name="property.block"
                  value={formData.property.block}
                  onChange={handleChange}
                  placeholder="Enter block number"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formLegalDescription">
                <Form.Label>Legal Description</Form.Label>
                <Form.Control
                  type="text"
                  name="legalDescription"
                  value={formData.legalDescription}
                  onChange={handleChange}
                  placeholder="Enter legal description"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formExpectedPossession">
                <Form.Label>Expected Possession Date</Form.Label>
                <Form.Control
                  type="date"
                  name="expectedPossessionDate"
                  value={formData.expectedPossessionDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Sales Info */}
          <h6 className="fw-bold mb-3">Sales Info</h6>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formBaseSellingPrice">
                <Form.Label>Base Selling Price</Form.Label>
                <Form.Control
                  type="text"
                  name="sales.baseSellingPrice"
                  value={formData.sales.baseSellingPrice}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formGST">
                <Form.Label>GST 5%</Form.Label>
                <Form.Control
                  type="text"
                  name="sales.gst"
                  value={formData.sales.gst}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formRebate">
                <Form.Label>Rebate</Form.Label>
                <Form.Control
                  type="text"
                  name="sales.rebate"
                  value={formData.sales.rebate}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formTotalPrice">
                <Form.Label>Total Price</Form.Label>
                <Form.Control
                  type="text"
                  name="sales.totalPrice"
                  value={formData.sales.totalPrice}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Statement of Adjustments Details */}
          <h6 className="fw-bold mb-3">Statement of Adjustments</h6>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formBaseHomePrice">
                <Form.Label>Base Home Price (including Lot Cost)</Form.Label>
                <Form.Control
                  type="text"
                  name="baseHomePrice"
                  value={formData.baseHomePrice}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formExtraSelections">
                <Form.Label>Extra Selections and Promotions</Form.Label>
                <Form.Control
                  type="text"
                  name="extraSelectionsAndPromotions"
                  value={formData.extraSelectionsAndPromotions}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formSubtotal">
                <Form.Label>Subtotal</Form.Label>
                <Form.Control
                  type="text"
                  name="subtotal"
                  value={formData.subtotal}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formAllowance">
                <Form.Label>Allowance</Form.Label>
                <Form.Control
                  type="text"
                  name="allowance"
                  value={formData.allowance}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Approved Upgrades List */}
          <h6 className="fw-bold mb-2">Approved Upgrades</h6>
          {formData.approvedUpgrades.map((upgrade, index) => (
            <Row key={index} className="mb-2 align-items-center">
              <Col md={8}>
                <Form.Control
                  type="text"
                  value={upgrade.description}
                  onChange={(e) => handleUpgradeChange(index, 'description', e.target.value)}
                  placeholder="Upgrade description"
                />
              </Col>
              <Col md={3}>
                <Form.Control
                  type="text"
                  value={upgrade.amount}
                  onChange={(e) => handleUpgradeChange(index, 'amount', e.target.value)}
                  placeholder="$0.00"
                />
              </Col>
              <Col md={1}>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => removeUpgradeItem(index)}
                  className="mt-1"
                >
                  ×
                </Button>
              </Col>
            </Row>
          ))}
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={addUpgradeItem}
            className="mb-3"
          >
            + Add Upgrade
          </Button>

          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formSubtotalAfterAllowance">
                <Form.Label>Subtotal (after Allowance)</Form.Label>
                <Form.Control
                  type="text"
                  name="subtotalAfterAllowance"
                  value={formData.subtotalAfterAllowance}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formTotalClosingSalePrice">
                <Form.Label>Total Closing/Sale Price</Form.Label>
                <Form.Control
                  type="text"
                  name="totalClosingSalePrice"
                  value={formData.totalClosingSalePrice}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formGST5Percent">
                <Form.Label>GST 5%</Form.Label>
                <Form.Control
                  type="text"
                  name="gst5Percent"
                  value={formData.gst5Percent}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formTotalSalesPrice">
                <Form.Label>Total Sales Price</Form.Label>
                <Form.Control
                  type="text"
                  name="totalSalesPrice"
                  value={formData.totalSalesPrice}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="formDepositsToDate">
                <Form.Label>Deposits To Date (With Sunview)</Form.Label>
                <Form.Control
                  type="text"
                  name="depositsToDate"
                  value={formData.depositsToDate}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formCashToClose">
                <Form.Label>Cash To Close (Balance as of Today)</Form.Label>
                <Form.Control
                  type="text"
                  name="cashToClose"
                  value={formData.cashToClose}
                  onChange={handleChange}
                  placeholder="$0.00"
                />
              </Form.Group>
            </Col>
          </Row>
        </Container>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Changes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default EditSOA;