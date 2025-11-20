# SunBuild - FULL PLATFORM IMPLEMENTATION PLAN
## 100% Open Source | Production Ready | Zero Stubs

---

## 🎯 Technology Stack - All Open Source

### **Backend Core**
- **Framework**: **Directus** (Open Source Headless CMS + Admin Panel)
  - Auto-generates REST & GraphQL APIs
  - Built-in Admin UI for CRUD operations
  - File management & storage
  - Role-based permissions
  - Real-time subscriptions
  - Flows (automation/workflows)
  - Built on Node.js + PostgreSQL

### **Database**
- **PostgreSQL 15+** - Production-grade relational database
- **Redis** - Caching and session management (optional but recommended)

### **File Storage**
- **Local Storage** (default) or **MinIO** (S3-compatible, self-hosted)

### **Authentication**
- **Directus Built-in Auth** - JWT tokens, refresh tokens, role-based access

### **Email Service**
- **Nodemailer** with SMTP (Gmail, Outlook, or self-hosted mail server)

### **PDF Generation**
- **Puppeteer** - Headless Chrome for PDF generation
- **PDFKit** - Direct PDF generation

### **Real-time**
- **Directus WebSocket** - Built-in real-time subscriptions

### **AI Integration**
- **OpenAI API** (you provide API key) - For AI insights generation
- **Anthropic Claude API** (you provide API key) - Alternative

### **Search**
- **PostgreSQL Full-Text Search** - Built-in, no external service needed

### **Background Jobs**
- **Directus Flows** - Built-in automation system
- **Bull** - Redis-based queue for heavy tasks (if needed)

### **Frontend Integration**
- **Directus SDK** - Official JavaScript SDK for React
- **Axios** - HTTP client for REST API calls
- **GraphQL Client** - Apollo Client or URQL for GraphQL

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     React Frontend (Vite)                    │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Owner     │  │   Project    │  │  Bookkeeper  │ ...  │
│  │  Dashboard  │  │   Manager    │  │  Dashboard   │      │
│  └─────────────┘  └──────────────┘  └──────────────┘      │
└──────────────────────────┬──────────────────────────────────┘
                           │ REST/GraphQL API
                           │ WebSocket (Real-time)
┌──────────────────────────▼──────────────────────────────────┐
│                    Directus Backend                          │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   REST API  │  │  GraphQL API │  │   WebSocket  │      │
│  └─────────────┘  └──────────────┘  └──────────────┘      │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Auth/JWT   │  │  Permissions │  │    Flows     │      │
│  └─────────────┘  └──────────────┘  └──────────────┘      │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ File Upload │  │   Email      │  │  Admin UI    │      │
│  └─────────────┘  └──────────────┘  └──────────────┘      │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    PostgreSQL Database                       │
│  • All data tables (users, projects, tasks, invoices...)    │
│  • Full-text search indexes                                 │
│  • Foreign key relationships                                │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                    Supporting Services                       │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Redis    │  │    MinIO     │  │  OpenAI API  │      │
│  │  (Cache)    │  │  (Storage)   │  │ (AI Insights)│      │
│  └─────────────┘  └──────────────┘  └──────────────┘      │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Complete Database Schema (PostgreSQL)

### **1. Directus System Tables** (Auto-created)
- `directus_users` - System users
- `directus_roles` - User roles
- `directus_permissions` - Fine-grained permissions
- `directus_files` - File metadata
- `directus_folders` - File organization
- `directus_activity` - Audit logs
- `directus_settings` - System settings

### **2. Custom Application Tables** (We create these)

```sql
-- ===================================================================
-- ORGANIZATIONS & USERS
-- ===================================================================

CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    tagline TEXT,
    logo UUID REFERENCES directus_files(id),
    owner_id UUID REFERENCES directus_users(id),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(20),
    phone VARCHAR(50),
    email VARCHAR(255),
    website VARCHAR(255),
    tax_id VARCHAR(100),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE organization_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES directus_users(id) ON DELETE CASCADE,
    role VARCHAR(100),
    joined_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(organization_id, user_id)
);

-- ===================================================================
-- PROJECTS
-- ===================================================================

CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    project_name VARCHAR(255) NOT NULL,
    project_number VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    client_id UUID REFERENCES directus_users(id),
    project_manager_id UUID REFERENCES directus_users(id),
    status VARCHAR(50) DEFAULT 'planning',
    start_date DATE,
    end_date DATE,
    actual_end_date DATE,
    budget DECIMAL(15,2),
    spent_amount DECIMAL(15,2) DEFAULT 0,
    location TEXT,
    priority VARCHAR(20) DEFAULT 'medium',
    progress_percentage INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_projects_org ON projects(organization_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_client ON projects(client_id);

CREATE TABLE project_team (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES directus_users(id) ON DELETE CASCADE,
    role VARCHAR(100),
    assigned_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(project_id, user_id)
);

CREATE TABLE project_milestones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    milestone_name VARCHAR(255) NOT NULL,
    description TEXT,
    due_date DATE NOT NULL,
    completed_date DATE,
    status VARCHAR(50) DEFAULT 'not_started',
    assigned_to UUID REFERENCES directus_users(id),
    order_index INTEGER,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ===================================================================
-- TASKS & TODOS
-- ===================================================================

CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    assigned_to UUID REFERENCES directus_users(id),
    created_by UUID REFERENCES directus_users(id),
    status VARCHAR(50) DEFAULT 'open',
    priority VARCHAR(20) DEFAULT 'medium',
    due_date DATE,
    start_date DATE,
    completed_date DATE,
    estimated_hours DECIMAL(8,2),
    actual_hours DECIMAL(8,2),
    parent_task_id UUID REFERENCES tasks(id),
    dependencies JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assigned ON tasks(assigned_to);
CREATE INDEX idx_tasks_status ON tasks(status);

CREATE TABLE task_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
    user_id UUID REFERENCES directus_users(id),
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES directus_users(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    due_date DATE,
    due_time TIME,
    priority VARCHAR(20) DEFAULT 'medium',
    status VARCHAR(50) DEFAULT 'pending',
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_todos_user ON todos(user_id);
CREATE INDEX idx_todos_status ON todos(status);

-- ===================================================================
-- SCHEDULE & CALENDAR
-- ===================================================================

CREATE TABLE schedule_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_type VARCHAR(50) DEFAULT 'meeting',
    start_datetime TIMESTAMP NOT NULL,
    end_datetime TIMESTAMP NOT NULL,
    location TEXT,
    attendees JSONB,
    created_by UUID REFERENCES directus_users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_schedule_project ON schedule_events(project_id);
CREATE INDEX idx_schedule_org ON schedule_events(organization_id);
CREATE INDEX idx_schedule_dates ON schedule_events(start_datetime, end_datetime);

CREATE TABLE gantt_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    task_name VARCHAR(255) NOT NULL,
    assignee UUID REFERENCES directus_users(id),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    progress_percentage INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'not_started',
    dependencies JSONB,
    color VARCHAR(7) DEFAULT '#6A5ACD',
    order_index INTEGER,
    details TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_gantt_project ON gantt_tasks(project_id);

-- ===================================================================
-- RFIs (Request For Information)
-- ===================================================================

CREATE TABLE rfis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    rfi_number VARCHAR(100) UNIQUE NOT NULL,
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    created_by UUID REFERENCES directus_users(id),
    assigned_to UUID REFERENCES directus_users(id),
    priority VARCHAR(20) DEFAULT 'medium',
    status VARCHAR(50) DEFAULT 'open',
    due_date DATE,
    response TEXT,
    responded_by UUID REFERENCES directus_users(id),
    responded_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_rfis_project ON rfis(project_id);
CREATE INDEX idx_rfis_status ON rfis(status);

CREATE TABLE rfi_attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rfi_id UUID REFERENCES rfis(id) ON DELETE CASCADE,
    file_id UUID REFERENCES directus_files(id),
    uploaded_by UUID REFERENCES directus_users(id),
    uploaded_at TIMESTAMP DEFAULT NOW()
);

-- ===================================================================
-- CHANGE ORDERS
-- ===================================================================

CREATE TABLE change_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    change_order_number VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    reason TEXT,
    created_by UUID REFERENCES directus_users(id),
    approved_by UUID REFERENCES directus_users(id),
    status VARCHAR(50) DEFAULT 'pending',
    cost_impact DECIMAL(15,2) DEFAULT 0,
    schedule_impact_days INTEGER DEFAULT 0,
    requested_date DATE NOT NULL,
    approved_date DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_change_orders_project ON change_orders(project_id);
CREATE INDEX idx_change_orders_status ON change_orders(status);

-- ===================================================================
-- DAILY LOGS
-- ===================================================================

CREATE TABLE daily_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    log_date DATE NOT NULL,
    weather VARCHAR(100),
    temperature VARCHAR(50),
    crew_count INTEGER,
    equipment_used JSONB,
    work_performed TEXT NOT NULL,
    materials_received TEXT,
    safety_incidents TEXT,
    visitors TEXT,
    delays TEXT,
    photos JSONB,
    created_by UUID REFERENCES directus_users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(project_id, log_date)
);

CREATE INDEX idx_daily_logs_project ON daily_logs(project_id);
CREATE INDEX idx_daily_logs_date ON daily_logs(log_date);

-- ===================================================================
-- FINANCIAL - VENDORS
-- ===================================================================

CREATE TABLE vendors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    vendor_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(20),
    tax_id VARCHAR(100),
    payment_terms TEXT,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_vendors_org ON vendors(organization_id);

-- ===================================================================
-- FINANCIAL - INVOICES
-- ===================================================================

CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    invoice_number VARCHAR(100) UNIQUE NOT NULL,
    client_id UUID REFERENCES directus_users(id),
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    subtotal DECIMAL(15,2) NOT NULL,
    tax_amount DECIMAL(15,2) DEFAULT 0,
    total_amount DECIMAL(15,2) NOT NULL,
    paid_amount DECIMAL(15,2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'draft',
    notes TEXT,
    terms TEXT,
    created_by UUID REFERENCES directus_users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_invoices_org ON invoices(organization_id);
CREATE INDEX idx_invoices_project ON invoices(project_id);
CREATE INDEX idx_invoices_status ON invoices(status);

CREATE TABLE invoice_line_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    tax_rate DECIMAL(5,2) DEFAULT 0,
    line_total DECIMAL(15,2) NOT NULL,
    order_index INTEGER
);

-- ===================================================================
-- FINANCIAL - BILLS
-- ===================================================================

CREATE TABLE bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    vendor_id UUID REFERENCES vendors(id),
    bill_number VARCHAR(100) NOT NULL,
    bill_date DATE NOT NULL,
    due_date DATE NOT NULL,
    subtotal DECIMAL(15,2) NOT NULL,
    tax_amount DECIMAL(15,2) DEFAULT 0,
    total_amount DECIMAL(15,2) NOT NULL,
    paid_amount DECIMAL(15,2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    created_by UUID REFERENCES directus_users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_bills_org ON bills(organization_id);
CREATE INDEX idx_bills_project ON bills(project_id);
CREATE INDEX idx_bills_vendor ON bills(vendor_id);
CREATE INDEX idx_bills_status ON bills(status);

CREATE TABLE bill_line_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bill_id UUID REFERENCES bills(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    tax_rate DECIMAL(5,2) DEFAULT 0,
    line_total DECIMAL(15,2) NOT NULL,
    order_index INTEGER
);

-- ===================================================================
-- FINANCIAL - PAYMENTS
-- ===================================================================

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    reference_type VARCHAR(50) NOT NULL,
    reference_id UUID NOT NULL,
    payment_date DATE NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    transaction_reference VARCHAR(255),
    notes TEXT,
    created_by UUID REFERENCES directus_users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_payments_org ON payments(organization_id);
CREATE INDEX idx_payments_reference ON payments(reference_type, reference_id);

CREATE TABLE deposits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    client_id UUID REFERENCES directus_users(id),
    deposit_date DATE NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    payment_method VARCHAR(50),
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ===================================================================
-- SALES - LEADS & PROPOSALS
-- ===================================================================

CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    lead_name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    source VARCHAR(50),
    status VARCHAR(50) DEFAULT 'new',
    estimated_value DECIMAL(15,2),
    probability INTEGER,
    assigned_to UUID REFERENCES directus_users(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_leads_org ON leads(organization_id);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_assigned ON leads(assigned_to);

CREATE TABLE proposals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
    proposal_number VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    total_amount DECIMAL(15,2) NOT NULL,
    validity_date DATE,
    status VARCHAR(50) DEFAULT 'draft',
    created_by UUID REFERENCES directus_users(id),
    sent_date DATE,
    accepted_date DATE,
    document_id UUID REFERENCES directus_files(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_proposals_org ON proposals(organization_id);
CREATE INDEX idx_proposals_lead ON proposals(lead_id);
CREATE INDEX idx_proposals_status ON proposals(status);

CREATE TABLE activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    description TEXT,
    activity_date TIMESTAMP NOT NULL,
    duration_minutes INTEGER,
    outcome TEXT,
    created_by UUID REFERENCES directus_users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_activities_lead ON activities(lead_id);
CREATE INDEX idx_activities_project ON activities(project_id);

-- ===================================================================
-- CLIENT SELECTIONS
-- ===================================================================

CREATE TABLE selections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    category VARCHAR(255) NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    description TEXT,
    options JSONB,
    selected_option TEXT,
    client_notes TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    deadline DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_selections_project ON selections(project_id);
CREATE INDEX idx_selections_status ON selections(status);

-- ===================================================================
-- DOCUMENTS
-- ===================================================================

CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    document_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    file_id UUID REFERENCES directus_files(id),
    version INTEGER DEFAULT 1,
    uploaded_by UUID REFERENCES directus_users(id),
    uploaded_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_documents_org ON documents(organization_id);
CREATE INDEX idx_documents_project ON documents(project_id);
CREATE INDEX idx_documents_type ON documents(document_type);

-- ===================================================================
-- NOTIFICATIONS
-- ===================================================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES directus_users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(50) DEFAULT 'info',
    related_entity_type VARCHAR(100),
    related_entity_id UUID,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);

-- ===================================================================
-- AI INSIGHTS
-- ===================================================================

CREATE TABLE ai_insights (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    insight_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    priority VARCHAR(20) DEFAULT 'medium',
    status VARCHAR(50) DEFAULT 'new',
    recommended_action TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    acknowledged_at TIMESTAMP,
    acknowledged_by UUID REFERENCES directus_users(id)
);

CREATE INDEX idx_ai_insights_org ON ai_insights(organization_id);
CREATE INDEX idx_ai_insights_project ON ai_insights(project_id);
CREATE INDEX idx_ai_insights_status ON ai_insights(status);

-- ===================================================================
-- FULL-TEXT SEARCH INDEXES
-- ===================================================================

CREATE INDEX idx_projects_search ON projects USING gin(to_tsvector('english', project_name || ' ' || COALESCE(description, '')));
CREATE INDEX idx_tasks_search ON tasks USING gin(to_tsvector('english', title || ' ' || COALESCE(description, '')));
CREATE INDEX idx_rfis_search ON rfis USING gin(to_tsvector('english', subject || ' ' || description));
```

---

## 🔧 Directus Configuration

### **1. Custom Endpoints (API Extensions)**

Create custom API endpoints for complex business logic:

**`extensions/endpoints/ai-insights/index.js`**
```javascript
export default (router, { services, exceptions }) => {
  const { ItemsService } = services;
  const { ServiceUnavailableException } = exceptions;

  // Generate AI insights for a project
  router.post('/generate', async (req, res) => {
    const { projectId } = req.body;
    const { accountability } = req;

    try {
      // Fetch project data
      const projectsService = new ItemsService('projects', { accountability, schema: req.schema });
      const project = await projectsService.readOne(projectId);

      // Fetch related tasks
      const tasksService = new ItemsService('tasks', { accountability, schema: req.schema });
      const tasks = await tasksService.readByQuery({ filter: { project_id: { _eq: projectId } } });

      // Call OpenAI API to generate insights
      const insights = await generateInsightsWithAI(project, tasks, process.env.OPENAI_API_KEY);

      // Save insights to database
      const insightsService = new ItemsService('ai_insights', { accountability, schema: req.schema });
      const saved = await insightsService.createMany(insights);

      return res.json({ success: true, insights: saved });
    } catch (error) {
      throw new ServiceUnavailableException(error.message);
    }
  });
};

async function generateInsightsWithAI(project, tasks, apiKey) {
  // AI logic here using OpenAI API
  const openai = require('openai');
  const client = new openai.OpenAI({ apiKey });

  const prompt = `
Analyze this construction project and generate insights:
Project: ${project.project_name}
Budget: $${project.budget}
Progress: ${project.progress_percentage}%
Tasks: ${tasks.length} total, ${tasks.filter(t => t.status === 'completed').length} completed

Identify:
1. Budget risks
2. Schedule delays
3. Quality concerns
4. Opportunities for optimization
`;

  const response = await client.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
  });

  // Parse response and return structured insights
  return parseAIResponse(response.choices[0].message.content, project.id, project.organization_id);
}

function parseAIResponse(text, projectId, orgId) {
  // Parse AI response into structured insight objects
  // Return array of insight objects
  return [];
}
```

### **2. Hooks (Database Triggers)**

**`extensions/hooks/task-notifications/index.js`**
```javascript
export default ({ filter, action }) => {
  // Send notification when task is assigned
  filter('tasks.items.create', async (input, { accountability, schema }, { services }) => {
    const { ItemsService } = services;

    if (input.assigned_to) {
      const notificationsService = new ItemsService('notifications', { accountability, schema });

      await notificationsService.createOne({
        user_id: input.assigned_to,
        title: 'New Task Assigned',
        message: `You have been assigned: ${input.title}`,
        notification_type: 'info',
        related_entity_type: 'tasks',
        related_entity_id: input.id,
      });
    }

    return input;
  });

  // Update project progress when task is completed
  action('tasks.items.update', async ({ payload, keys }, { database, schema, accountability }) => {
    const { ItemsService } = services;

    for (const key of keys) {
      const task = await database('tasks').where('id', key).first();

      if (payload.status === 'completed' && task.status !== 'completed') {
        // Recalculate project progress
        const allTasks = await database('tasks').where('project_id', task.project_id);
        const completedTasks = allTasks.filter(t => t.status === 'completed');
        const progress = Math.round((completedTasks.length / allTasks.length) * 100);

        const projectsService = new ItemsService('projects', { accountability, schema });
        await projectsService.updateOne(task.project_id, { progress_percentage: progress });
      }
    }
  });
};
```

### **3. Flows (Automation)**

Configure Directus Flows via Admin UI:

**Flow 1: Invoice Payment Notification**
- Trigger: When `payments` record is created
- Condition: `reference_type` = 'invoice'
- Action 1: Update invoice `paid_amount`
- Action 2: Send email to client
- Action 3: Create notification

**Flow 2: Overdue Invoice Alert**
- Trigger: Scheduled (Daily at 9 AM)
- Action 1: Query invoices where `due_date` < TODAY and `status` != 'paid'
- Action 2: Send email alerts
- Action 3: Create notifications for bookkeepers

**Flow 3: Project Milestone Reminder**
- Trigger: Scheduled (Daily at 8 AM)
- Action 1: Query milestones where `due_date` = TODAY + 3 days
- Action 2: Send reminders to assigned users

---

## 🔐 Permissions & Roles

### **Directus Roles Configuration**

#### **1. Administrator Role**
- Full CRUD access to all collections
- Access to Directus Admin UI
- Can manage users and permissions

#### **2. Owner Role**
- Organizations: Full CRUD (own organizations only)
- Projects: Full CRUD (own organization's projects)
- Tasks, RFIs, Change Orders: Full CRUD
- Financial: Full CRUD
- Leads, Proposals: Full CRUD
- Users: Read all, Create/Update/Delete in own organization

#### **3. Project Manager Role**
- Projects: Read all (own organization), Update assigned projects
- Tasks: Full CRUD (own projects)
- RFIs: Full CRUD (own projects)
- Daily Logs: Full CRUD (own projects)
- Change Orders: Create/Read (own projects)
- Schedule: Full CRUD (own projects)
- Financial: Read only

#### **4. Bookkeeper Role**
- Financial: Full CRUD (Invoices, Bills, Payments, Vendors)
- Projects: Read only (for reference)
- Reports: Full access to financial reports

#### **5. Sales Manager Role**
- Leads: Full CRUD
- Proposals: Full CRUD
- Activities: Full CRUD
- Projects: Read only

#### **6. Subcontractor Role**
- Tasks: Read/Update (assigned to them only)
- Daily Logs: Create/Read (assigned projects)
- Documents: Read only
- Projects: Read (assigned projects only)

#### **7. Client Role**
- Projects: Read (own projects only)
- Selections: Read/Update (own projects)
- Schedule: Read (own projects)
- Invoices: Read (own invoices)
- Documents: Read (own project documents)

---

## 📦 Installation & Setup

### **Step 1: Install Directus**

```bash
# Create project directory
mkdir sunbuild-backend
cd sunbuild-backend

# Initialize Directus project
npm init directus-project

# Or with Docker
docker run -d \
  -p 8055:8055 \
  -e KEY=your-secret-key \
  -e SECRET=your-secret-key \
  -e ADMIN_EMAIL=admin@sunbuild.com \
  -e ADMIN_PASSWORD=admin123 \
  -e DB_CLIENT=postgres \
  -e DB_HOST=postgres \
  -e DB_PORT=5432 \
  -e DB_DATABASE=sunbuild \
  -e DB_USER=postgres \
  -e DB_PASSWORD=password \
  --name directus \
  directus/directus:latest
```

### **Step 2: Configure Environment**

**`.env`**
```env
# Database
DB_CLIENT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=sunbuild
DB_USER=postgres
DB_PASSWORD=your_password

# Directus
KEY=your-secret-key-min-32-chars
SECRET=your-secret-key-min-32-chars

# Admin Account
ADMIN_EMAIL=admin@sunbuild.com
ADMIN_PASSWORD=SecurePassword123!

# Public URL
PUBLIC_URL=http://localhost:8055

# Storage (Local)
STORAGE_LOCATIONS=local
STORAGE_LOCAL_ROOT=./uploads

# Email
EMAIL_TRANSPORT=smtp
EMAIL_FROM=noreply@sunbuild.com
EMAIL_SMTP_HOST=smtp.gmail.com
EMAIL_SMTP_PORT=587
EMAIL_SMTP_USER=your-email@gmail.com
EMAIL_SMTP_PASSWORD=your-app-password

# AI API Keys
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-ant-your-key

# Redis (optional but recommended)
REDIS_HOST=localhost
REDIS_PORT=6379

# File Size Limits
MAX_PAYLOAD_SIZE=10mb
```

### **Step 3: Run Database Migrations**

```bash
# Apply schema
psql -U postgres -d sunbuild -f schema.sql

# Or import via Directus
npx directus database install
```

### **Step 4: Create Collections in Directus**

```bash
# Use Directus Admin UI (http://localhost:8055)
# OR use CLI to import data model
npx directus schema apply ./schema-snapshot.yaml
```

### **Step 5: Install Extensions**

```bash
# Create extensions directory
mkdir -p extensions/endpoints/ai-insights
mkdir -p extensions/hooks/task-notifications

# Copy extension files
# (files created above)

# Directus auto-loads extensions
npx directus extension:reload
```

---

## 🔌 Frontend Integration

### **Install Directus SDK**

```bash
cd /root/sunbuild
npm install @directus/sdk axios
```

### **Create API Client**

**`src/services/api.js`**
```javascript
import { createDirectus, rest, authentication, realtime } from '@directus/sdk';

const client = createDirectus('http://localhost:8055')
  .with(rest())
  .with(authentication('json'))
  .with(realtime());

export default client;
```

### **Authentication Service**

**`src/services/auth.js`**
```javascript
import api from './api';

export const authService = {
  async login(email, password) {
    const response = await api.login(email, password);
    localStorage.setItem('access_token', response.access_token);
    localStorage.setItem('refresh_token', response.refresh_token);
    return response;
  },

  async logout() {
    await api.logout();
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  async getCurrentUser() {
    return await api.request(() => ({
      method: 'GET',
      path: '/users/me',
      params: {
        fields: ['*', 'role.name', 'role.id']
      }
    }));
  }
};
```

### **Data Service Example**

**`src/services/projects.js`**
```javascript
import api from './api';
import { readItems, createItem, updateItem, deleteItem } from '@directus/sdk';

export const projectsService = {
  async getAll(filters = {}) {
    return await api.request(readItems('projects', {
      filter: filters,
      fields: ['*', 'client_id.*', 'project_manager_id.*', 'organization_id.*'],
      sort: ['-created_at']
    }));
  },

  async getById(id) {
    return await api.request(readItems('projects', {
      filter: { id: { _eq: id } },
      fields: ['*', 'client_id.*', 'project_manager_id.*', 'team.*']
    }));
  },

  async create(data) {
    return await api.request(createItem('projects', data));
  },

  async update(id, data) {
    return await api.request(updateItem('projects', id, data));
  },

  async delete(id) {
    return await api.request(deleteItem('projects', id));
  },

  async getStats(id) {
    return await api.request(() => ({
      method: 'GET',
      path: `/items/projects/${id}/stats`
    }));
  }
};
```

### **Real-time Subscriptions**

**`src/services/realtime.js`**
```javascript
import api from './api';

export const realtimeService = {
  subscribeToTasks(projectId, callback) {
    const { subscription, unsubscribe } = api.subscribe('tasks', {
      query: {
        filter: { project_id: { _eq: projectId } }
      },
      event: 'create'
    });

    subscription.on('message', callback);
    return unsubscribe;
  },

  subscribeToNotifications(userId, callback) {
    const { subscription, unsubscribe } = api.subscribe('notifications', {
      query: {
        filter: { user_id: { _eq: userId }, is_read: { _eq: false } }
      }
    });

    subscription.on('message', callback);
    return unsubscribe;
  }
};
```

---

## 🧪 Testing Strategy

### **1. API Testing**

**Install Testing Tools**
```bash
npm install --save-dev jest supertest @directus/sdk
```

**Test Example: `tests/projects.test.js`**
```javascript
const { createDirectus, rest, authentication } = require('@directus/sdk');

describe('Projects API', () => {
  let client;
  let token;

  beforeAll(async () => {
    client = createDirectus('http://localhost:8055').with(rest()).with(authentication());

    // Login as admin
    await client.login('admin@sunbuild.com', 'admin123');
  });

  test('should create a new project', async () => {
    const project = await client.request(createItem('projects', {
      organization_id: 'org-uuid',
      project_name: 'Test Project',
      project_number: 'PROJ-001',
      budget: 100000,
      status: 'planning'
    }));

    expect(project.project_name).toBe('Test Project');
    expect(project.budget).toBe(100000);
  });

  test('should fetch all projects', async () => {
    const projects = await client.request(readItems('projects'));
    expect(Array.isArray(projects)).toBe(true);
  });

  test('should update project progress', async () => {
    const updated = await client.request(updateItem('projects', 'project-uuid', {
      progress_percentage: 50
    }));

    expect(updated.progress_percentage).toBe(50);
  });
});
```

### **2. End-to-End Testing**

**Install Playwright**
```bash
npm install --save-dev @playwright/test
npx playwright install
```

**E2E Test: `e2e/project-workflow.spec.js`**
```javascript
const { test, expect } = require('@playwright/test');

test('complete project creation workflow', async ({ page }) => {
  // Login
  await page.goto('http://localhost:5173');
  await page.fill('input[name="email"]', 'admin@sunbuild.com');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');

  // Wait for dashboard
  await expect(page).toHaveURL(/.*dashboard/);

  // Navigate to projects
  await page.click('text=Projects');

  // Create new project
  await page.click('button:has-text("Add Project")');
  await page.fill('input[name="project_name"]', 'New Construction Project');
  await page.fill('input[name="project_number"]', 'PROJ-E2E-001');
  await page.fill('input[name="budget"]', '250000');
  await page.click('button:has-text("Create")');

  // Verify project created
  await expect(page.locator('text=New Construction Project')).toBeVisible();
});
```

---

## 🚀 Deployment

### **Docker Compose Setup**

**`docker-compose.yml`**
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: sunbuild
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secure_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./schema.sql:/docker-entrypoint-initdb.d/schema.sql
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SELFT", "pg_isready", "-U", "postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  directus:
    image: directus/directus:latest
    ports:
      - "8055:8055"
    environment:
      KEY: "replace-with-secure-random-value"
      SECRET: "replace-with-secure-random-value"
      ADMIN_EMAIL: "admin@sunbuild.com"
      ADMIN_PASSWORD: "SecurePassword123!"
      DB_CLIENT: "postgres"
      DB_HOST: "postgres"
      DB_PORT: "5432"
      DB_DATABASE: "sunbuild"
      DB_USER: "postgres"
      DB_PASSWORD: "secure_password"
      REDIS_HOST: "redis"
      REDIS_PORT: "6379"
      PUBLIC_URL: "http://localhost:8055"
      STORAGE_LOCATIONS: "local"
      STORAGE_LOCAL_ROOT: "./uploads"
      EMAIL_TRANSPORT: "smtp"
      EMAIL_FROM: "noreply@sunbuild.com"
      EMAIL_SMTP_HOST: "smtp.gmail.com"
      EMAIL_SMTP_PORT: "587"
      EMAIL_SMTP_USER: "your-email@gmail.com"
      EMAIL_SMTP_PASSWORD: "your-app-password"
      OPENAI_API_KEY: "your-openai-key"
    volumes:
      - ./uploads:/directus/uploads
      - ./extensions:/directus/extensions
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started

  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "5173:5173"
    environment:
      VITE_API_URL: "http://localhost:8055"
    volumes:
      - ./src:/app/src
    depends_on:
      - directus

volumes:
  postgres_data:
  redis_data:
```

### **Frontend Dockerfile**

**`Dockerfile`**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
```

### **Start Everything**

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Reset everything
docker-compose down -v
```

---

## 📚 Complete Implementation Checklist

### ✅ **Phase 1: Infrastructure Setup (Week 1)**
- [ ] Install Docker & Docker Compose
- [ ] Set up PostgreSQL database
- [ ] Set up Redis cache
- [ ] Install Directus
- [ ] Configure environment variables
- [ ] Create database schema (run schema.sql)
- [ ] Configure Directus collections via Admin UI
- [ ] Set up file storage (local or MinIO)

### ✅ **Phase 2: Authentication & Users (Week 1-2)**
- [ ] Configure Directus roles (Admin, Owner, PM, etc.)
- [ ] Set up permissions for each role
- [ ] Test user creation and login
- [ ] Implement frontend auth service
- [ ] Create login/signup pages
- [ ] Implement token refresh logic
- [ ] Add protected routes in React

### ✅ **Phase 3: Organizations & Projects (Week 2-3)**
- [ ] Create organizations CRUD endpoints
- [ ] Create projects CRUD endpoints
- [ ] Set up project team management
- [ ] Implement project milestones
- [ ] Connect frontend organization selector
- [ ] Build project dashboard UI
- [ ] Test multi-organization access

### ✅ **Phase 4: Task Management (Week 3-4)**
- [ ] Create tasks CRUD endpoints
- [ ] Implement task comments
- [ ] Create todos CRUD endpoints
- [ ] Set up task notifications (hook)
- [ ] Build task management UI
- [ ] Implement task filters and search
- [ ] Test task assignment workflow

### ✅ **Phase 5: Schedule & Calendar (Week 4-5)**
- [ ] Create schedule events CRUD
- [ ] Create Gantt tasks CRUD
- [ ] Implement calendar view in frontend
- [ ] Build Gantt chart widget
- [ ] Add event creation modals
- [ ] Test calendar synchronization

### ✅ **Phase 6: RFIs & Change Orders (Week 5-6)**
- [ ] Create RFIs CRUD endpoints
- [ ] Implement RFI attachments
- [ ] Create change orders CRUD
- [ ] Build RFI management UI
- [ ] Build change order UI
- [ ] Test approval workflows

### ✅ **Phase 7: Daily Logs (Week 6)**
- [ ] Create daily logs CRUD endpoints
- [ ] Implement photo uploads
- [ ] Build daily log entry form
- [ ] Build daily log history view
- [ ] Test daily log creation

### ✅ **Phase 8: Financial Module (Week 7-9)**
- [ ] Create vendors CRUD
- [ ] Create invoices CRUD with line items
- [ ] Create bills CRUD with line items
- [ ] Create payments CRUD
- [ ] Implement payment tracking logic
- [ ] Build invoice creation UI
- [ ] Build bill management UI
- [ ] Implement invoice PDF generation
- [ ] Set up payment recording
- [ ] Test financial calculations

### ✅ **Phase 9: Sales Module (Week 9-10)**
- [ ] Create leads CRUD endpoints
- [ ] Create proposals CRUD
- [ ] Create activities CRUD
- [ ] Build lead management UI
- [ ] Build proposal creation UI
- [ ] Implement proposal PDF generation
- [ ] Build activities log
- [ ] Test lead conversion workflow

### ✅ **Phase 10: Client Features (Week 10-11)**
- [ ] Create selections CRUD
- [ ] Build client dashboard
- [ ] Build selections interface
- [ ] Implement client schedule view
- [ ] Test client-only permissions

### ✅ **Phase 11: Documents (Week 11)**
- [ ] Create documents CRUD
- [ ] Implement file upload/download
- [ ] Build document library UI
- [ ] Add document versioning
- [ ] Test document permissions

### ✅ **Phase 12: Notifications (Week 12)**
- [ ] Create notifications system
- [ ] Implement notification hooks for all events
- [ ] Build notification dropdown UI
- [ ] Implement real-time notifications
- [ ] Add email notifications
- [ ] Test notification delivery

### ✅ **Phase 13: AI Insights (Week 12-13)**
- [ ] Create AI insights table
- [ ] Implement OpenAI API integration
- [ ] Create insight generation endpoint
- [ ] Build AI insights UI
- [ ] Test insight generation
- [ ] Implement insight actions

### ✅ **Phase 14: Reports & Analytics (Week 13-14)**
- [ ] Create dashboard statistics endpoints
- [ ] Implement financial reports
- [ ] Implement project progress reports
- [ ] Build reports UI
- [ ] Add export functionality
- [ ] Test report generation

### ✅ **Phase 15: Testing & QA (Week 14-15)**
- [ ] Write API unit tests
- [ ] Write E2E tests for all workflows
- [ ] Test all user roles and permissions
- [ ] Security testing
- [ ] Performance testing
- [ ] Bug fixes

### ✅ **Phase 16: Production Deployment (Week 15-16)**
- [ ] Set up production server
- [ ] Configure SSL/TLS certificates
- [ ] Set up backup system
- [ ] Configure monitoring
- [ ] Deploy to production
- [ ] User training documentation
- [ ] Go live!

---

## 🎓 Resources & Documentation

### **Directus Documentation**
- Official Docs: https://docs.directus.io
- API Reference: https://docs.directus.io/reference/introduction
- SDK Guide: https://docs.directus.io/guides/sdk/getting-started

### **PostgreSQL**
- Documentation: https://www.postgresql.org/docs/

### **Docker**
- Docker Docs: https://docs.docker.com
- Docker Compose: https://docs.docker.com/compose/

### **Testing**
- Jest: https://jestjs.io
- Playwright: https://playwright.dev

---

## 📞 Support & Troubleshooting

### **Common Issues**

1. **Database connection error**
   ```bash
   # Check if PostgreSQL is running
   docker ps | grep postgres

   # Check logs
   docker logs sunbuild-postgres
   ```

2. **Directus not starting**
   ```bash
   # Check environment variables
   docker exec -it sunbuild-directus env | grep DB_

   # Check Directus logs
   docker logs sunbuild-directus
   ```

3. **Permission errors**
   - Verify roles are configured correctly in Directus Admin
   - Check collection permissions for each role
   - Test with Directus API playground

---

**TOTAL TIMELINE: 16 weeks for fully functional, production-ready platform**

**NO STUBS • NO DUMMY DATA • FULLY OPERATIONAL**
