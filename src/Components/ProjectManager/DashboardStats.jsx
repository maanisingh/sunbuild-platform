import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Form } from 'react-bootstrap';
import { FaClipboardList, FaFileAlt, FaCalendarCheck, FaCheckCircle, FaClock, FaUsers, FaPlus, FaComment, FaEye, FaExclamationTriangle, FaDollarSign, FaFolder, FaChevronDown, FaInfoCircle } from 'react-icons/fa';

const DashboardStats= () => {
  return (
    <Container fluid style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Header Section */}
      <div style={{
        backgroundColor: '#FFF8E1',
        borderRadius: '8px',
        padding: '12px 16px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            backgroundColor: '#9C27B0',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '16px'
          }}>
            P
          </div>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Project Management</span>
        </div>
        <div style={{
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <FaChevronDown style={{ fontSize: '12px', color: '#666' }} />
        </div>
      </div>

      {/* Stats Cards Section */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaClipboardList size={24} color="#4CAF50" />, title: "Active To-Dos", count: "23" },
          { icon: <FaFileAlt size={24} color="#FF9800" />, title: "Pending RFIs", count: "8" },
          { icon: <FaCalendarCheck size={24} color="#4CAF50" />, title: "Today's Task", count: "12" },
          { icon: <FaCheckCircle size={24} color="#2196F3" />, title: "Completed", count: "45" },
          { icon: <FaClock size={24} color="#9C27B0" />, title: "Milestones", count: "5" },
          { icon: <FaUsers size={24} color="#607D8B" />, title: "Team Members", count: "15" }
        ].map((item, index) => (
          <Col key={index} xs={6} sm={4} md={2}>
            <Card style={{
              border: 'none',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center',
              backgroundColor: 'white'
            }}>
              <div style={{ marginBottom: '8px' }}>{item.icon}</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>{item.title}</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{item.count}</div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Change Orders Section */}
      <Card style={{
        border: 'none',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h5 style={{ margin: 0, fontWeight: '600' }}>Change Orders</h5>
          <Button variant="warning" size="sm" style={{
            backgroundColor: '#FFC107',
            borderColor: '#FFC107',
            color: 'black',
            fontWeight: '600',
            padding: '4px 12px',
            fontSize: '14px'
          }}>
            <FaPlus size={12} style={{ marginRight: '4px' }} /> Create Change Order
          </Button>
        </div>

        <Card style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '12px'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Add Smart Home Package</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>South Shore Estates - Unit 12</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>Client: Johnson Family</div>
              <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                Need clarification on electrical requirements for kitchen island outlets and lighting.
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <div style={{ color: '#4CAF50', fontWeight: '600', fontSize: '14px' }}>+$8,500</div>
              <Badge bg="secondary" style={{
                backgroundColor: 'white',
                color: '#333',
                border: '1px solid #ddd',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                Pending Approval
              </Badge>
            </div>
          </div>

          <div style={{
            backgroundColor: '#FFF8E1',
            padding: '12px',
            borderRadius: '6px',
            marginBottom: '12px'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '4px' }}>Impact:</div>
            <div style={{ fontSize: '14px' }}>Schedule: +3 days, Budget: +$8,500</div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '12px'
          }}>
            <div style={{ fontSize: '12px', color: '#666' }}>
              Submitted: 10/01/2024 • 0 responses
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button variant="outline-secondary" size="sm" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaComment size={14} /> Respond
              </Button>
              <Button variant="outline-secondary" size="sm" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaEye size={14} />
              </Button>
            </div>
          </div>
        </Card>

         <Card style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '12px'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Add Smart Home Package</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>South Shore Estates - Unit 12</div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>Client: Johnson Family</div>
              <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                Need clarification on electrical requirements for kitchen island outlets and lighting.
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <div style={{ color: '#4CAF50', fontWeight: '600', fontSize: '14px' }}>+$8,500</div>
              <Badge bg="secondary" style={{
                backgroundColor: 'white',
                color: '#333',
                border: '1px solid #ddd',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                Pending Approval
              </Badge>
            </div>
          </div>

          <div style={{
            backgroundColor: '#FFF8E1',
            padding: '12px',
            borderRadius: '6px',
            marginBottom: '12px'
          }}>
            <div style={{ fontWeight: '600', marginBottom: '4px' }}>Impact:</div>
            <div style={{ fontSize: '14px' }}>Schedule: +3 days, Budget: +$8,500</div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '12px'
          }}>
            <div style={{ fontSize: '12px', color: '#666' }}>
              Submitted: 10/01/2024 • 0 responses
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button variant="outline-secondary" size="sm" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaComment size={14} /> Respond
              </Button>
              <Button variant="outline-secondary" size="sm" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                padding: '4px 8px'
              }}>
                <FaEye size={14} />
              </Button>
            </div>
          </div>
        </Card>
      </Card>

      

      {/* AI Insights & Recommendations Section */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaInfoCircle style={{ color: '#2196F3', fontSize: '16px' }} />
          <h6 style={{ margin: 0, fontWeight: '600', fontSize: '14px' }}>AI Insights & Recommendations</h6>
        </div>
        <Button variant="link" style={{
          color: '#2196F3',
          padding: 0,
          fontSize: '12px',
          textDecoration: 'none'
        }}>
          View All
        </Button>
      </div>

      <Row className="g-3">
        {[
          {
            icon: <FaExclamationTriangle size={16} color="#FF5722" />,
            title: "Quality Risk",
            status: "HIGH",
            description: "Weather conditions may impact concrete",
            action: "View Details",
            bgColor: "#FFEBEE"
          },
          {
            icon: <FaDollarSign size={16} color="#4CAF50" />,
            title: "Deposits",
            status: "MEDIUM",
            description: "$245k in client deposits expected",
            action: "Process",
            bgColor: "#E8F5E9"
          },
          {
            icon: <FaFolder size={16} color="#2196F3" />,
            title: "Documents",
            status: "NEW",
            description: "3 permit applications require",
            action: "Review",
            bgColor: "#E3F2FD"
          }
        ].map((item, index) => (
          <Col key={index} xs={12} sm={6} md={4}>
            <Card style={{
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              padding: '12px',
              backgroundColor: item.bgColor,
              height: '100%'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                {item.icon}
                <span style={{ fontWeight: '600', fontSize: '14px' }}>{item.title}</span>
                <Badge bg="danger" style={{
                  fontSize: '10px',
                  padding: '2px 6px',
                  marginLeft: '4px'
                }}>
                  {item.status}
                </Badge>
              </div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                {item.description}
              </div>
              <Button variant="link" style={{
                color: '#2196F3',
                padding: 0,
                fontSize: '12px',
                textDecoration: 'none'
              }}>
                {item.action}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default DashboardStats;