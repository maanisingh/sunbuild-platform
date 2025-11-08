// StatementOfAdjustmentsModal.jsx
import React from 'react';
import { Modal } from 'react-bootstrap';

const StatementOfAdjustmentsModal = ({ show, onHide }) => {
  return (
    <Modal show={show} onHide={onHide} size="lg" centered dialogClassName="soa-modal">
      <Modal.Body className="p-0" style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        {/* Header */}
        <div className="text-center p-3 border-bottom">
          <h4 className="fw-bold mb-0" style={{ fontSize: '1.3rem' }}>Statement of Adjustments</h4>
        </div>

        {/* Content */}
        <div className="p-4" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
          {/* Top Info Row */}
          <div className="d-flex justify-content-between mb-4">
            <div>
              <div><strong>Municipal Address :</strong> Teasted Inns lorem ipsum</div>
              <div><strong>Buyer Name :</strong> dfghjk</div>
              <div><strong>Phone :</strong> 32456778</div>
              <div><strong>Email :</strong> abc@abc.com</div>
            </div>
            <div>
              <div><strong>Date :</strong> November 8, 2025</div>
              <div><strong>Contract # :</strong> Test-001</div>
              <div><strong>Legal Description :</strong> 1, 1231, plan</div>
              <div><strong>Expected Possession Date :</strong></div>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-4" />

          {/* Main Table-like Structure */}
          <div className="mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span><strong>Base Home Price (including Lot Cost)</strong></span>
              <span>$1,234,546.00</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span><strong>Extra Selections and Promotions</strong></span>
              <span>$2,435,645.00</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span><strong>Subtotal</strong></span>
              <span>$3,670,191.00</span>
            </div>
          </div>

          {/* Approved Upgrades */}
          <div className="mb-4">
            <div className="fw-bold mb-2">Approved Upgrades</div>
            <div className="d-flex justify-content-between mb-1"><span>wqretrr</span><span>$1,234.00</span></div>
            <div className="d-flex justify-content-between mb-1"><span>Test</span><span>$123,456.00</span></div>
            <div className="d-flex justify-content-between mb-1"><span>wqretrr</span><span>$1,234.00</span></div>
            <div className="d-flex justify-content-between mb-1"><span>wqretrr</span><span>$1,234.00</span></div>
            <div className="d-flex justify-content-between mb-1"><span>wqretrr</span><span>$1,234.00</span></div>
            <div className="d-flex justify-content-between mb-1"><span>i want house</span><span>$2,000,000.00</span></div>
            <div className="d-flex justify-content-between mb-1"><span>wqretrr</span><span>$1,234.00</span></div>
            <div className="d-flex justify-content-between mb-1"><span>Allowance</span><span>$1,243,546,546.00</span></div>
            <div className="d-flex justify-content-between mt-2">
              <span><strong>Subtotal</strong></span>
              <span>-$1,241,415,686.00</span>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mb-3">
            <div className="d-flex justify-content-between mb-2">
              <span><strong>Total Closing/Sale Price</strong></span>
              <span>-$1,237,745,495.00</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span><strong>GST 5%</strong></span>
              <span>-$61,887,274.75</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span><strong>Total Sales Price</strong></span>
              <span>-$1,299,632,769.75</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span><strong>Deposits To Date (With Sunview)</strong></span>
              <span>$86,845,679.00</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span><strong>Cash To Close (Balance as of Today)</strong></span>
              <span>-$1,386,478,448.75</span>
            </div>
          </div>

          {/* Footer Divider */}
          <hr className="my-3" />
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default StatementOfAdjustmentsModal;