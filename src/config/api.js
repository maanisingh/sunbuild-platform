// API Configuration for SunBuild Platform

export const API_CONFIG = {
  // Backend API URL - will be set via environment variable in production
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8055',

  // API endpoints
  ENDPOINTS: {
    AUTH: '/auth',
    USERS: '/users',
    ORGANIZATIONS: '/items/organizations',
    PROJECTS: '/items/projects',
    TASKS: '/items/tasks',
    TODOS: '/items/todos',
    SCHEDULE: '/items/schedule_events',
    GANTT: '/items/gantt_tasks',
    RFIS: '/items/rfis',
    CHANGE_ORDERS: '/items/change_orders',
    DAILY_LOGS: '/items/daily_logs',
    INVOICES: '/items/invoices',
    BILLS: '/items/bills',
    PAYMENTS: '/items/payments',
    VENDORS: '/items/vendors',
    LEADS: '/items/leads',
    PROPOSALS: '/items/proposals',
    SELECTIONS: '/items/selections',
    DOCUMENTS: '/items/documents',
    NOTIFICATIONS: '/items/notifications',
    AI_INSIGHTS: '/items/ai_insights',
  },

  // Request timeout
  TIMEOUT: 30000,

  // Headers
  HEADERS: {
    'Content-Type': 'application/json',
  },
};

export default API_CONFIG;
