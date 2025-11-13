import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Alert } from "react-bootstrap";

const SettingOwer = () => {
  // Modal state for AI Insights
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({
    title: "",
    content: "",
    badge: "",
    badgeVariant: ""
  });

  // States for Internal Users and Settings
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [showQuickBooksModal, setShowQuickBooksModal] = useState(false);
  const [showFileStorageModal, setShowFileStorageModal] = useState(false);
  
  // States for Security Settings
  const [showPasswordPolicyModal, setShowPasswordPolicyModal] = useState(false);
  const [showSessionTimeoutModal, setShowSessionTimeoutModal] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  
  // Form states
  const [emailSettings, setEmailSettings] = useState({
    systemEmails: true,
    projectUpdates: true,
    billingAlerts: false,
    marketingEmails: false
  });
  
  const [whatsappSettings, setWhatsappSettings] = useState({
    businessNumber: "",
    apiKey: "",
    autoResponders: true
  });
  
  const [quickbooksSettings, setQuickbooksSettings] = useState({
    apiKey: "",
    syncFrequency: "daily",
    autoInvoicing: true
  });
  
  const [fileStorageSettings, setFileStorageSettings] = useState({
    storageProvider: "local",
    maxFileSize: "10",
    retentionPeriod: "365"
  });
  
  const [passwordPolicy, setPasswordPolicy] = useState({
    minLength: 8,
    requireUppercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    expireDays: 90
  });
  
  const [sessionTimeout, setSessionTimeout] = useState(4);
  
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const handleViewDetails = (title, content, badge, badgeVariant) => {
    setModalContent({
      title,
      content,
      badge,
      badgeVariant
    });
    setShowModal(true);
  };
  
  const handleSaveSettings = (settingName) => {
    setAlertMessage(`${settingName} settings saved successfully!`);
    setShowSuccessAlert(true);
    setTimeout(() => setShowSuccessAlert(false), 3000);
  };
  
  const toggleTwoFactor = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    setAlertMessage(`Two-Factor Authentication ${!twoFactorEnabled ? 'enabled' : 'disabled'}!`);
    setShowSuccessAlert(true);
    setTimeout(() => setShowSuccessAlert(false), 3000);
  };

  return (
    <Container className="my-4">
      {/* Success Alert */}
      {showSuccessAlert && (
        <Alert variant="success" className="mb-4" dismissible onClose={() => setShowSuccessAlert(false)}>
          {alertMessage}
        </Alert>
      )}
      
      {/* INTERNAL USERS AND ROLES */}
      <Row className="mb-4">
        <Col md={6} className="mb-3">
          <h5>Internal Users and Roles</h5>

          <Card className="mb-3">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <Card.Title className="mb-1">Email Notifications</Card.Title>
                <Card.Text className="text-muted mb-0">System-wide email settings</Card.Text>
              </div>
              <Button variant="warning" onClick={() => setShowEmailModal(true)}>Configure</Button>
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <Card.Title className="mb-1">WhatsApp Integration</Card.Title>
                <Card.Text className="text-muted mb-0">Business messaging setup</Card.Text>
              </div>
              <Button variant="warning" onClick={() => setShowWhatsAppModal(true)}>Setup</Button>
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <Card.Title className="mb-1">QuickBooks Integration</Card.Title>
                <Card.Text className="text-muted mb-0">Accounting system sync</Card.Text>
              </div>
              <Button variant="warning" onClick={() => setShowQuickBooksModal(true)}>Setup</Button>
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <Card.Title className="mb-1">File Storage</Card.Title>
                <Card.Text className="text-muted mb-0">Documents and photo storage</Card.Text>
              </div>
              <Button variant="warning" onClick={() => setShowFileStorageModal(true)}>Manage</Button>
            </Card.Body>
          </Card>
        </Col>

        {/* SECURITY SETTINGS */}
        <Col md={6} className="mb-3">
          <h5>Security Settings</h5>

          <Card className="mb-3">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <Card.Title className="mb-1">Two-Factor Authentication</Card.Title>
                <Card.Text className="text-muted mb-0">Enhanced security for all users</Card.Text>
              </div>
              <Button variant={twoFactorEnabled ? "primary" : "secondary"} onClick={toggleTwoFactor}>
                {twoFactorEnabled ? "Enabled" : "Disabled"}
              </Button>
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <Card.Title className="mb-1">Password Policy</Card.Title>
                <Card.Text className="text-muted mb-0">Minimum Requirements</Card.Text>
              </div>
              <Button variant="warning" onClick={() => setShowPasswordPolicyModal(true)}>Edit</Button>
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <Card.Title className="mb-1">Session Timeout</Card.Title>
                <Card.Text className="text-muted mb-0">Auto-Logout settings</Card.Text>
              </div>
              <Button variant="link" className="p-0 text-decoration-none" onClick={() => setShowSessionTimeoutModal(true)}>
                <span className="fw-bold">{sessionTimeout} Hours</span>
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* AI INSIGHTS */}
      <h5 className="mb-3">AI Insights & Recommendations</h5>
      <Row className="mb-2">
        <Col md={4} sm={6} xs={12} className="mb-3">
          <Card border="danger">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span>⚠ Quality Risk</span>
                <Badge bg="danger">HIGH</Badge>
              </div>
              <Card.Text>Weather conditions may impact concrete</Card.Text>
              <Button variant="link" className="p-0" onClick={() => handleViewDetails(
                "Quality Risk",
                "Weather conditions may impact concrete quality. Current forecast shows potential rain in the next 48 hours which could affect concrete curing process. Consider scheduling adjustments or implementing protective measures for ongoing concrete work.",
                "HIGH",
                "danger"
              )}>View Details</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} sm={6} xs={12} className="mb-3">
          <Card border="success">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span>💰 Deposits</span>
                <Badge bg="success">MEDIUM</Badge>
              </div>
              <Card.Text>$245k in client deposits expected</Card.Text>
              <Button variant="link" className="p-0" onClick={() => handleViewDetails(
                "Deposits",
                "$245k in client deposits expected this week. Three clients have indicated they will be making payments for projects: Johnson Construction ($85k), Smith Development ($120k), and Davis Properties ($40k). Ensure proper allocation to respective project accounts.",
                "MEDIUM",
                "success"
              )}>View Details</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} sm={6} xs={12} className="mb-3">
          <Card border="primary">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span>📄 Documents</span>
                <Badge bg="primary">NEW</Badge>
              </div>
              <Card.Text>3 permit applications require review</Card.Text>
              <Button variant="link" className="p-0" onClick={() => handleViewDetails(
                "Documents",
                "Three permit applications require immediate review before submission: Johnson Project (Building Permit), Smith Development (Electrical Permit), and Davis Properties (Plumbing Permit). All applications are due for submission by Friday to avoid project delays.",
                "NEW",
                "primary"
              )}>View Details</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="text-end">
        <Button variant="link">View All</Button>
      </div>

      {/* Modal for Details */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center">
            {modalContent.title}
            <Badge className="ms-2" bg={modalContent.badgeVariant}>
              {modalContent.badge}
            </Badge>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>{modalContent.content}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      
      {/* Email Notifications Modal */}
      <Modal show={showEmailModal} onHide={() => setShowEmailModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Email Notification Settings</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Check 
              type="switch"
              id="system-emails"
              label="System Emails"
              checked={emailSettings.systemEmails}
              onChange={(e) => setEmailSettings({...emailSettings, systemEmails: e.target.checked})}
              className="mb-3"
            />
            <Form.Check 
              type="switch"
              id="project-updates"
              label="Project Updates"
              checked={emailSettings.projectUpdates}
              onChange={(e) => setEmailSettings({...emailSettings, projectUpdates: e.target.checked})}
              className="mb-3"
            />
            <Form.Check 
              type="switch"
              id="billing-alerts"
              label="Billing Alerts"
              checked={emailSettings.billingAlerts}
              onChange={(e) => setEmailSettings({...emailSettings, billingAlerts: e.target.checked})}
              className="mb-3"
            />
            <Form.Check 
              type="switch"
              id="marketing-emails"
              label="Marketing Emails"
              checked={emailSettings.marketingEmails}
              onChange={(e) => setEmailSettings({...emailSettings, marketingEmails: e.target.checked})}
              className="mb-3"
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEmailModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            handleSaveSettings("Email Notification");
            setShowEmailModal(false);
          }}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
      
      {/* WhatsApp Integration Modal */}
      <Modal show={showWhatsAppModal} onHide={() => setShowWhatsAppModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>WhatsApp Business Setup</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Business Phone Number</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="+1234567890"
                value={whatsappSettings.businessNumber}
                onChange={(e) => setWhatsappSettings({...whatsappSettings, businessNumber: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>API Key</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="Enter your API key"
                value={whatsappSettings.apiKey}
                onChange={(e) => setWhatsappSettings({...whatsappSettings, apiKey: e.target.value})}
              />
            </Form.Group>
            <Form.Check 
              type="switch"
              id="auto-responders"
              label="Enable Auto-Responders"
              checked={whatsappSettings.autoResponders}
              onChange={(e) => setWhatsappSettings({...whatsappSettings, autoResponders: e.target.checked})}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowWhatsAppModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            handleSaveSettings("WhatsApp Integration");
            setShowWhatsAppModal(false);
          }}>
            Save Setup
          </Button>
        </Modal.Footer>
      </Modal>
      
      {/* QuickBooks Integration Modal */}
      <Modal show={showQuickBooksModal} onHide={() => setShowQuickBooksModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>QuickBooks Integration Setup</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>API Key</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="Enter your QuickBooks API key"
                value={quickbooksSettings.apiKey}
                onChange={(e) => setQuickbooksSettings({...quickbooksSettings, apiKey: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Sync Frequency</Form.Label>
              <Form.Select 
                value={quickbooksSettings.syncFrequency}
                onChange={(e) => setQuickbooksSettings({...quickbooksSettings, syncFrequency: e.target.value})}
              >
                <option value="realtime">Real-time</option>
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </Form.Select>
            </Form.Group>
            <Form.Check 
              type="switch"
              id="auto-invoicing"
              label="Enable Automatic Invoicing"
              checked={quickbooksSettings.autoInvoicing}
              onChange={(e) => setQuickbooksSettings({...quickbooksSettings, autoInvoicing: e.target.checked})}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowQuickBooksModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            handleSaveSettings("QuickBooks Integration");
            setShowQuickBooksModal(false);
          }}>
            Save Setup
          </Button>
        </Modal.Footer>
      </Modal>
      
      {/* File Storage Modal */}
      <Modal show={showFileStorageModal} onHide={() => setShowFileStorageModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>File Storage Management</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Storage Provider</Form.Label>
              <Form.Select 
                value={fileStorageSettings.storageProvider}
                onChange={(e) => setFileStorageSettings({...fileStorageSettings, storageProvider: e.target.value})}
              >
                <option value="local">Local Server</option>
                <option value="aws">Amazon S3</option>
                <option value="azure">Azure Blob Storage</option>
                <option value="google">Google Cloud Storage</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Maximum File Size (MB)</Form.Label>
              <Form.Control 
                type="number" 
                value={fileStorageSettings.maxFileSize}
                onChange={(e) => setFileStorageSettings({...fileStorageSettings, maxFileSize: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>File Retention Period (Days)</Form.Label>
              <Form.Control 
                type="number" 
                value={fileStorageSettings.retentionPeriod}
                onChange={(e) => setFileStorageSettings({...fileStorageSettings, retentionPeriod: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowFileStorageModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            handleSaveSettings("File Storage");
            setShowFileStorageModal(false);
          }}>
            Save Settings
          </Button>
        </Modal.Footer>
      </Modal>
      
      {/* Password Policy Modal */}
      <Modal show={showPasswordPolicyModal} onHide={() => setShowPasswordPolicyModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Password Policy Settings</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Minimum Password Length</Form.Label>
              <Form.Control 
                type="number" 
                value={passwordPolicy.minLength}
                onChange={(e) => setPasswordPolicy({...passwordPolicy, minLength: e.target.value})}
              />
            </Form.Group>
            <Form.Check 
              type="switch"
              id="require-uppercase"
              label="Require Uppercase Letters"
              checked={passwordPolicy.requireUppercase}
              onChange={(e) => setPasswordPolicy({...passwordPolicy, requireUppercase: e.target.checked})}
              className="mb-3"
            />
            <Form.Check 
              type="switch"
              id="require-numbers"
              label="Require Numbers"
              checked={passwordPolicy.requireNumbers}
              onChange={(e) => setPasswordPolicy({...passwordPolicy, requireNumbers: e.target.checked})}
              className="mb-3"
            />
            <Form.Check 
              type="switch"
              id="require-special"
              label="Require Special Characters"
              checked={passwordPolicy.requireSpecialChars}
              onChange={(e) => setPasswordPolicy({...passwordPolicy, requireSpecialChars: e.target.checked})}
              className="mb-3"
            />
            <Form.Group className="mb-3">
              <Form.Label>Password Expiration (Days)</Form.Label>
              <Form.Control 
                type="number" 
                value={passwordPolicy.expireDays}
                onChange={(e) => setPasswordPolicy({...passwordPolicy, expireDays: e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPasswordPolicyModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            handleSaveSettings("Password Policy");
            setShowPasswordPolicyModal(false);
          }}>
            Save Policy
          </Button>
        </Modal.Footer>
      </Modal>
      
      {/* Session Timeout Modal */}
      <Modal show={showSessionTimeoutModal} onHide={() => setShowSessionTimeoutModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Session Timeout Settings</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Auto-Logout After (Hours)</Form.Label>
              <Form.Select 
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
              >
                <option value="1">1 Hour</option>
                <option value="2">2 Hours</option>
                <option value="4">4 Hours</option>
                <option value="8">8 Hours</option>
                <option value="24">24 Hours</option>
              </Form.Select>
            </Form.Group>
            <Form.Text className="text-muted">
              Users will be automatically logged out after the specified period of inactivity.
            </Form.Text>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowSessionTimeoutModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            handleSaveSettings("Session Timeout");
            setShowSessionTimeoutModal(false);
          }}>
            Save Setting
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default SettingOwer;