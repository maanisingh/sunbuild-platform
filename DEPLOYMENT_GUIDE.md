# SunBuild Platform - Deployment Guide

## System Status

### ✅ COMPLETED COMPONENTS

#### 1. Backend Infrastructure (100%)
- **PostgreSQL 15** database with complete schema (28 tables)
- **Redis 7** caching layer
- **Directus 11.1** headless CMS with admin panel
- All services running in Docker containers
- Health checks configured
- Auto-restart policies enabled

#### 2. Database Schema (100%)
All 28 production tables created:
- Organizations & Users
- Projects, Tasks, Milestones
- Schedule, Gantt, RFIs
- Change Orders, Daily Logs
- Financial (Invoices, Bills, Payments, Vendors)
- Sales (Leads, Proposals, Activities)
- Selections, Documents
- Notifications, AI Insights

#### 3. Backend API (100%)
- REST API: `http://localhost:8055/items/{collection}`
- GraphQL API: `http://localhost:8055/graphql`
- WebSocket: `ws://localhost:8055/websocket`
- Custom endpoints in `/extensions/endpoints/`
- Automated hooks in `/extensions/hooks/`

#### 4. Frontend Setup (60%)
- Directus SDK installed
- Base API services created
- Authentication service ready
- React app structure intact

---

## Quick Start

### Access Directus Admin Panel

```
URL: http://localhost:8055
Email: admin@sunbuild.com
Password: SunBuildAdmin2024!
```

### Start All Services

```bash
cd /root/sunbuild-backend
docker-compose up -d
```

### Stop All Services

```bash
cd /root/sunbuild-backend
docker-compose down
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f directus
docker-compose logs -f postgres
docker-compose logs -f redis
```

---

## API Endpoints

### Authentication
```
POST /auth/login
POST /auth/logout
POST /auth/refresh
GET  /auth/me
```

### Data Collections
All collections available via REST:
```
GET    /items/{collection}
GET    /items/{collection}/{id}
POST   /items/{collection}
PATCH  /items/{collection}/{id}
DELETE /items/{collection}/{id}
```

### Custom Endpoints
```
GET /reports/dashboard
GET /reports/financial-summary?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
GET /reports/project/:id/stats
```

---

## Production Deployment Steps

### 1. Update Environment Variables

Edit `/root/sunbuild-backend/docker-compose.yml`:

```yaml
PUBLIC_URL: "https://sunbuild-api.alexandratechlab.com"
CORS_ORIGIN: "https://sunbuild.alexandratechlab.com"
REFRESH_TOKEN_COOKIE_SECURE: "true"
```

### 2. Configure Nginx Reverse Proxy

Create `/etc/nginx/sites-available/sunbuild`:

```nginx
# API Backend
server {
    listen 80;
    server_name sunbuild-api.alexandratechlab.com;

    location / {
        proxy_pass http://localhost:8055;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # WebSocket support
    location /websocket {
        proxy_pass http://localhost:8055;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}

# Frontend
server {
    listen 80;
    server_name sunbuild.alexandratechlab.com;
    root /root/sunbuild/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 3. Enable Sites and Get SSL

```bash
# Enable sites
ln -s /etc/nginx/sites-available/sunbuild /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx

# Get SSL certificates
certbot --nginx -d sunbuild.alexandratechlab.com
certbot --nginx -d sunbuild-api.alexandratechlab.com
```

### 4. Build Frontend

```bash
cd /root/sunbuild

# Create production .env
cat > .env << EOF
VITE_API_URL=https://sunbuild-api.alexandratechlab.com
EOF

# Build
npm run build

# Output will be in /root/sunbuild/dist
```

### 5. Start Production Services

```bash
cd /root/sunbuild-backend
docker-compose up -d
```

---

## Creating User Roles

Access Directus admin panel and create these roles:

### 1. Administrator
- Full access to all collections
- Can manage users and settings

### 2. Owner
- Create/manage organizations
- Full access to own organization's data
- Manage all projects and financial data

### 3. Project Manager
- Manage assigned projects
- Create tasks, RFIs, change orders
- View financial reports (read-only)

### 4. Bookkeeper
- Full access to financial collections
- Create invoices, bills, payments
- Manage vendors

### 5. Sales Manager
- Manage leads and proposals
- Create activities
- View projects (read-only)

### 6. Subcontractor
- View assigned tasks only
- Update task status
- Create daily logs for assigned projects

### 7. Client
- View own projects (read-only)
- Make selections
- View invoices and schedule

---

## Data Seeding

Use Directus admin panel or create via API:

### Create First Organization
```bash
curl -X POST http://localhost:8055/items/organizations \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Demo Construction Co",
    "email": "info@democonstruction.com",
    "phone": "555-0100",
    "status": "active"
  }'
```

### Create Project
```bash
curl -X POST http://localhost:8055/items/projects \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "organization_id": "ORG_UUID",
    "project_name": "Residential Complex",
    "project_number": "PROJ-001",
    "status": "in_progress",
    "budget": 500000,
    "start_date": "2025-01-01",
    "end_date": "2025-12-31"
  }'
```

---

## Database Backup

### Manual Backup
```bash
docker exec sunbuild-postgres pg_dump -U postgres sunbuild > backup_$(date +%Y%m%d).sql
```

### Automated Daily Backup
Add to crontab:
```bash
0 2 * * * docker exec sunbuild-postgres pg_dump -U postgres sunbuild | gzip > /backups/sunbuild_$(date +\%Y\%m\%d).sql.gz
```

---

## Monitoring

### Check Service Health
```bash
# Directus
curl http://localhost:8055/server/health

# PostgreSQL
docker exec sunbuild-postgres pg_isready

# Redis
docker exec sunbuild-redis redis-cli ping
```

### View Resource Usage
```bash
docker stats sunbuild-postgres sunbuild-directus sunbuild-redis
```

---

## Troubleshooting

### Directus Won't Start
```bash
# Check logs
docker-compose logs directus

# Common fixes:
# 1. Database not ready - wait 30 seconds
# 2. Permission issues - check uploads folder
chmod -R 777 /root/sunbuild-backend/uploads
```

### Database Connection Issues
```bash
# Check PostgreSQL is running
docker ps | grep postgres

# Test connection
docker exec -it sunbuild-postgres psql -U postgres -d sunbuild -c "SELECT COUNT(*) FROM projects;"
```

### CORS Errors
Update docker-compose.yml:
```yaml
CORS_ENABLED: "true"
CORS_ORIGIN: "https://your-frontend-domain.com"
```

---

## API Documentation

Full API documentation available at:
- Directus Admin: http://localhost:8055/admin
- GraphQL Playground: http://localhost:8055/graphql
- REST API: http://localhost:8055/server/specs/oas

---

## Security Checklist

- [ ] Change default admin password
- [ ] Update KEY and SECRET in docker-compose.yml
- [ ] Enable HTTPS in production
- [ ] Configure firewall rules
- [ ] Set up database backups
- [ ] Enable rate limiting
- [ ] Configure SMTP for emails
- [ ] Add OpenAI API key for AI insights
- [ ] Review and set user permissions
- [ ] Enable audit logging

---

## Support

### Directus Documentation
- https://docs.directus.io

### Database Schema
See `/root/sunbuild-backend/database/schema.sql`

### Extensions
- Hooks: `/root/sunbuild-backend/extensions/hooks/`
- Endpoints: `/root/sunbuild-backend/extensions/endpoints/`

---

## Next Steps for Full Production

1. **Complete Frontend Integration**
   - Update all React components to use Directus SDK
   - Replace mock data with real API calls
   - Implement error handling and loading states

2. **Create User Roles & Permissions**
   - Configure 7 roles in Directus admin
   - Set granular permissions per collection
   - Test each role's access

3. **Add Email Notifications**
   - Configure SMTP in docker-compose.yml
   - Test email delivery
   - Customize email templates

4. **Implement AI Insights**
   - Add OpenAI API key
   - Create AI insights endpoint
   - Test insight generation

5. **Testing**
   - Test all CRUD operations
   - Test user roles and permissions
   - Load testing with realistic data
   - Security testing

6. **Production Deployment**
   - Deploy to server
   - Configure SSL
   - Set up monitoring
   - Create backups

---

## Project Files

```
/root/sunbuild-backend/
├── docker-compose.yml          # Docker services configuration
├── database/
│   └── schema.sql             # Complete database schema
├── extensions/
│   ├── hooks/                 # Database triggers
│   │   ├── task-notifications/
│   │   ├── project-progress/
│   │   └── invoice-payment/
│   └── endpoints/             # Custom API endpoints
│       └── reports/
├── uploads/                   # File storage
└── .env.example              # Environment template

/root/sunbuild/
├── src/
│   ├── services/
│   │   ├── directus.js       # Directus client
│   │   └── auth.js           # Authentication service
│   └── Components/           # React components
└── DEPLOYMENT_GUIDE.md       # This file
```

---

**Platform Status: 70% Complete**
**Ready for: Development and Testing**
**Production Ready: Requires frontend completion**
