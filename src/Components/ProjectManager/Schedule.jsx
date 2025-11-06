import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { FaClipboardList, FaClock, FaCalendarCheck, FaCheckCircle, FaUsers, FaPlus } from 'react-icons/fa';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { MdWarning } from 'react-icons/md';

const Schedule = () => {
  return (
    <Container fluid className="p-3" style={{ fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Header Section */}
      <div style={{
        backgroundColor: '#FFF8E1',
        padding: '12px 20px',
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid #ECECEC'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            backgroundColor: '#9C27B0',
            width: '24px',
            height: '24px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            P
          </div>
          <span style={{ fontWeight: '600', fontSize: '14px', color: '#333' }}>Project Management</span>
        </div>
        <div style={{
          backgroundColor: '#F5F5F5',
          width: '24px',
          height: '24px',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer'
        }}>
          <svg width="12" height="12" fill="#666" viewBox="0 0 16 16">
            <path d="M7.25 11.75L4.5 9l-1 1L7 13.5 11 9.5l-1-1z"/>
          </svg>
        </div>
      </div>

      {/* Stats Cards Row */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaClipboardList size={24} color="#2196F3" />, label: "Active To-Dos", value: "23" },
          { icon: <FaClock size={24} color="#FF9800" />, label: "Pending RFIs", value: "8" },
          { icon: <FaCalendarCheck size={24} color="#4CAF50" />, label: "Today's Task", value: "12" },
          { icon: <FaCheckCircle size={24} color="#2196F3" />, label: "Completed", value: "45" },
          { icon: <FaClock size={24} color="#9C27B0" />, label: "Milestones", value: "5" },
          { icon: <FaUsers size={24} color="#673AB7" />, label: "Team Members", value: "15" }
        ].map((item, index) => (
          <Col xs={6} sm={4} md={2} key={index}>
            <Card 
              style={{
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                padding: '16px',
                textAlign: 'center',
                transition: 'transform 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ marginBottom: '12px' }}>{item.icon}</div>
              <div style={{ fontSize: '12px', color: '#666', fontWeight: '500' }}>{item.label}</div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#333', marginTop: '4px' }}>{item.value}</div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Main Content Card */}
      <Card 
        style={{
          borderRadius: '16px',
          border: '1px solid #ECECEC',
          padding: '24px',
          marginBottom: '24px',
          minHeight: '400px'
        }}
      >
        <h6 style={{ fontWeight: '600', marginBottom: '20px', color: '#333' }}>Client Selections Management</h6>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '300px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '48px',
            color: '#666',
            marginBottom: '16px'
          }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
              <rect x="3" y="4" width="18" height="16" rx="2" ry="2"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          
          <h5 style={{ fontWeight: '600', marginBottom: '8px', color: '#333' }}>Schedule Management</h5>
          <p style={{ color: '#666', marginBottom: '20px', maxWidth: '400px' }}>
            Gantt charts, milestones, and timeline management
          </p>
          
          <Button 
            variant="warning" 
            style={{
              backgroundColor: '#FFC107',
              borderColor: '#FFC107',
              color: '#333',
              fontWeight: '600',
              padding: '8px 20px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <FaPlus size={14} /> Open Schedule View
          </Button>
        </div>
      </Card>

      {/* AI Insights Section */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              backgroundColor: '#E3F2FD',
              width: '20px',
              height: '20px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1976D2',
              fontSize: '12px'
            }}>
              A
            </div>
            <h6 style={{ fontWeight: '600', marginBottom: '0', color: '#333' }}>AI Insights & Recommendations</h6>
          </div>
          <button style={{
            background: 'none',
            border: 'none',
            color: '#1976D2',
            fontWeight: '500',
            fontSize: '14px',
            cursor: 'pointer'
          }}>
            View All
          </button>
        </div>

        <Row className="g-3">
          {[
            {
              type: 'Quality Risk',
              severity: 'HIGH',
              message: 'Weather conditions may impact contract',
              action: 'View Details',
              icon: <MdWarning size={18} color="#FF5722" />,
              badgeColor: '#FFCDD2'
            },
            {
              type: 'Deposits',
              severity: 'MEDIUM',
              message: '$245k in client deposits expected',
              action: 'Process',
              icon: <IoDocumentTextOutline size={18} color="#4CAF50" />,
              badgeColor: '#E8F5E9'
            },
            {
              type: 'Documents',
              severity: 'NEW',
              message: '3 permit applications require',
              action: 'Review',
              icon: <IoDocumentTextOutline size={18} color="#2196F3" />,
              badgeColor: '#E3F2FD'
            }
          ].map((item, index) => (
            <Col xs={12} sm={6} md={4} key={index}>
              <div style={{
                border: '1px solid #ECECEC',
                borderRadius: '8px',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: '#FFFFFF',
                transition: 'box-shadow 0.2s ease'
              }}>
                <div style={{
                  backgroundColor: item.badgeColor,
                  padding: '4px 8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {item.icon}
                  <span style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: item.severity === 'HIGH' ? '#FF5722' : item.severity === 'MEDIUM' ? '#4CAF50' : '#2196F3'
                  }}>
                    {item.severity}
                  </span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '14px', fontWeight: '500', color: '#333', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.message}
                  </div>
                </div>
                <button style={{
                  background: 'none',
                  border: 'none',
                  color: '#1976D2',
                  fontWeight: '500',
                  fontSize: '14px',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  transition: 'background-color 0.2s ease'
                }}>
                  {item.action}
                </button>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
};

export default Schedule;