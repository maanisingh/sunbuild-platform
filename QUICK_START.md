# SunBuild - Quick Start Guide

## System Access

### Directus Admin Panel
```
URL: http://localhost:8055
Email: admin@sunbuild.com
Password: SunBuildAdmin2024!
```

### Database Direct Access
```bash
docker exec -it sunbuild-postgres psql -U postgres -d sunbuild
```

## Essential Commands

### Start/Stop Services
```bash
cd /root/sunbuild-backend

# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# Restart specific service
docker-compose restart directus

# View logs
docker-compose logs -f directus
```

### Check Service Status
```bash
# All services
docker-compose ps

# Health checks
curl http://localhost:8055/server/health  # Should return: {"status":"ok"}
curl http://localhost:8055/server/ping    # Should return: pong
```

## API Examples

### Authentication
```bash
# Login
curl -X POST http://localhost:8055/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@sunbuild.com",
    "password": "SunBuildAdmin2024!"
  }'

# Response includes: access_token, refresh_token
```

### Get All Projects
```bash
# Replace TOKEN with your access_token from login
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:8055/items/projects
```

### Create a Project
```bash
curl -X POST http://localhost:8055/items/projects \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "organization_id": "YOUR_ORG_ID",
    "project_name": "New Construction Project",
    "project_number": "PROJ-001",
    "status": "planning",
    "budget": 250000
  }'
```

### Get Dashboard Stats
```bash
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:8055/reports/dashboard
```

## Available Collections

All accessible via: `/items/{collection_name}`

**Organizations:**
- organizations
- organization_users

**Projects:**
- projects
- project_team
- project_milestones

**Tasks:**
- tasks
- task_comments
- todos

**Schedule:**
- schedule_events
- gantt_tasks

**RFIs:**
- rfis
- rfi_attachments

**Financial:**
- invoices
- invoice_line_items
- bills
- bill_line_items
- payments
- deposits
- vendors

**Sales:**
- leads
- proposals
- activities

**Other:**
- change_orders
- daily_logs
- selections
- documents
- notifications
- ai_insights

## Common Tasks

### Create Your First Organization
1. Login to Directus admin: http://localhost:8055
2. Navigate to "organizations" collection
3. Click "Create Item"
4. Fill in organization details
5. Save

### Add Users to Organization
1. Go to "organization_users" collection
2. Click "Create Item"
3. Select organization_id and user_id
4. Set role (owner, manager, etc.)
5. Save

### Create a Project
1. Go to "projects" collection
2. Click "Create Item"
3. Fill in required fields:
   - organization_id
   - project_name
   - project_number (must be unique)
   - status
4. Optional: Set budget, dates, client
5. Save

### Add Tasks to Project
1. Go to "tasks" collection
2. Click "Create Item"
3. Fill in:
   - project_id
   - title
   - assigned_to
   - due_date
   - status
4. Save

## Frontend Development

### Start Development Server
```bash
cd /root/sunbuild
npm run dev
```

Access at: http://localhost:5173

### Environment Variables
Create `.env` file:
```
VITE_API_URL=http://localhost:8055
```

### Using the API in React
```javascript
import directus from './services/directus';
import { readItems } from '@directus/sdk';

// Get projects
const projects = await directus.request(readItems('projects'));

// Create project
const newProject = await directus.request(
  createItem('projects', {
    project_name: 'New Project',
    project_number: 'PROJ-001'
  })
);
```

## Troubleshooting

### Services Won't Start
```bash
# Check Docker
docker ps

# View logs
docker-compose logs

# Restart services
docker-compose restart
```

### Database Issues
```bash
# Check PostgreSQL
docker exec sunbuild-postgres pg_isready

# Access database
docker exec -it sunbuild-postgres psql -U postgres -d sunbuild

# View tables
\dt
```

### API Errors
```bash
# Check Directus logs
docker-compose logs directus | tail -50

# Test health
curl http://localhost:8055/server/health
```

### Permission Issues
```bash
# Fix upload directory
chmod -R 777 /root/sunbuild-backend/uploads
```

## Production Deployment

See `DEPLOYMENT_GUIDE.md` for complete instructions.

Quick steps:
1. Update environment variables
2. Configure Nginx
3. Get SSL certificate
4. Build frontend
5. Deploy

## Support

- Deployment Guide: `/root/sunbuild/DEPLOYMENT_GUIDE.md`
- Status Report: `/root/sunbuild/IMPLEMENTATION_STATUS_REPORT.md`
- Database Schema: `/root/sunbuild-backend/database/schema.sql`
- Directus Docs: https://docs.directus.io

## Important Files

```
/root/sunbuild-backend/
├── docker-compose.yml     # Service configuration
├── database/schema.sql    # Database structure
└── extensions/            # Custom code

/root/sunbuild/
├── src/services/          # API services
│   ├── directus.js
│   └── auth.js
└── src/Components/        # React components
```

---

**Quick Reference:**
- Admin URL: http://localhost:8055
- Admin Email: admin@sunbuild.com
- Admin Password: SunBuildAdmin2024!
- GraphQL: http://localhost:8055/graphql
- API Docs: http://localhost:8055/server/specs/oas
