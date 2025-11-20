# SunBuild Platform - Test Credentials & Access

## Production URLs (After Deployment)
```
Frontend: https://sunbuild.alexandratechlab.com
Backend API: https://sunbuild-api.alexandratechlab.com
Admin Panel: https://sunbuild-api.alexandratechlab.com/admin
```

## Development URLs (Current)
```
Frontend: http://localhost:5173
Backend API: http://localhost:8055
Admin Panel: http://localhost:8055/admin
GraphQL Playground: http://localhost:8055/graphql
API Documentation: http://localhost:8055/server/specs/oas
```

---

## Admin Credentials

### Directus Administrator
```
Email: admin@sunbuild.com
Password: SunBuildAdmin2024!
Role: Administrator
Access: Full system access
```

**What you can do:**
- Access admin panel
- Manage all collections
- Create/edit users
- Configure roles and permissions
- View system logs
- Manage settings

---

## Database Credentials

### PostgreSQL Database
```
Host: localhost (or sunbuild-postgres for Docker)
Port: 5432
Database: sunbuild
Username: postgres
Password: SunBuild2024SecurePass!
```

**Direct Access:**
```bash
# From host machine
psql -h localhost -p 5432 -U postgres -d sunbuild

# From Docker
docker exec -it sunbuild-postgres psql -U postgres -d sunbuild
```

### Redis Cache
```
Host: localhost (or sunbuild-redis for Docker)
Port: 6380 (external) / 6379 (internal)
Password: None
```

**Test Connection:**
```bash
# From Docker
docker exec -it sunbuild-redis redis-cli ping
# Response: PONG
```

---

## API Access Tokens

### Getting an Access Token

**Via cURL:**
```bash
curl -X POST http://localhost:8055/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@sunbuild.com",
    "password": "SunBuildAdmin2024!"
  }'
```

**Response:**
```json
{
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "refresh_token": "RkZGJmQxMzE2YTIzNmU3...",
    "expires": 900000
  }
}
```

**Using the Token:**
```bash
# Replace TOKEN with your access_token
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:8055/items/projects
```

---

## Test Users (To Be Created)

### 1. Owner Account
```
Email: owner@democonstruction.com
Password: Owner2024!
Role: Owner
Organization: Demo Construction Co
```

**Permissions:**
- Manage own organization
- Create/manage projects
- Assign team members
- Full financial access
- Create invoices and bills
- View all reports

### 2. Project Manager Account
```
Email: pm@democonstruction.com
Password: PM2024!
Role: Project Manager
Organization: Demo Construction Co
```

**Permissions:**
- Manage assigned projects
- Create/assign tasks
- Create RFIs and change orders
- View project financials (read-only)
- Update project progress
- Create daily logs

### 3. Bookkeeper Account
```
Email: bookkeeper@democonstruction.com
Password: Bookkeeper2024!
Role: Bookkeeper
Organization: Demo Construction Co
```

**Permissions:**
- Create/manage invoices
- Create/manage bills
- Record payments
- Manage vendors
- View financial reports
- Cannot edit projects

### 4. Sales Manager Account
```
Email: sales@democonstruction.com
Password: Sales2024!
Role: Sales Manager
Organization: Demo Construction Co
```

**Permissions:**
- Create/manage leads
- Create/manage proposals
- Log activities
- View projects (read-only)
- Convert leads to projects

### 5. Subcontractor Account
```
Email: subcontractor@example.com
Password: Sub2024!
Role: Subcontractor
Organization: None (assigned to projects)
```

**Permissions:**
- View assigned tasks only
- Update task status
- Add task comments
- Create daily logs for assigned projects
- View project schedule

### 6. Client Account
```
Email: client@example.com
Password: Client2024!
Role: Client
Project: (Assigned to specific projects)
```

**Permissions:**
- View assigned projects (read-only)
- Make client selections
- View invoices
- View project schedule
- View documents
- Cannot edit anything

---

## Creating Test Users

### Via Directus Admin Panel
1. Login to http://localhost:8055
2. Go to "User Directory" (directus_users)
3. Click "Create Item"
4. Fill in:
   - Email
   - Password
   - First Name
   - Last Name
   - Role (select from dropdown)
   - Status: Active
5. Save

### Via API
```bash
curl -X POST http://localhost:8055/users \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "owner@democonstruction.com",
    "password": "Owner2024!",
    "first_name": "John",
    "last_name": "Doe",
    "role": "ROLE_UUID",
    "status": "active"
  }'
```

---

## Test Data Suggestions

### Organizations
1. **Demo Construction Co**
   - Type: General Contractor
   - Location: New York, NY
   - Active Projects: 3

2. **ABC Builders Inc**
   - Type: Residential Builder
   - Location: Los Angeles, CA
   - Active Projects: 2

### Projects
1. **Manhattan Office Tower**
   - Type: Commercial
   - Budget: $5,000,000
   - Status: In Progress
   - Duration: 12 months

2. **Suburban Residential Complex**
   - Type: Residential
   - Budget: $2,500,000
   - Status: Planning
   - Duration: 8 months

3. **Shopping Mall Renovation**
   - Type: Commercial
   - Budget: $1,200,000
   - Status: In Progress
   - Duration: 6 months

### Tasks (Per Project)
- Foundation Work (Completed)
- Framing (In Progress)
- Electrical Rough-In (Pending)
- Plumbing Rough-In (Pending)
- HVAC Installation (Pending)
- Drywall (Not Started)
- Painting (Not Started)
- Final Inspection (Not Started)

### Invoices
1. **Invoice #INV-001**
   - Client: Manhattan Office Tower
   - Amount: $500,000
   - Status: Paid
   - Date: 2024-10-15

2. **Invoice #INV-002**
   - Client: Suburban Residential
   - Amount: $250,000
   - Status: Partially Paid
   - Paid: $100,000
   - Date: 2024-11-01

### Bills
1. **Bill #BILL-001**
   - Vendor: Steel Supplier Inc
   - Amount: $150,000
   - Status: Paid
   - Date: 2024-10-20

2. **Bill #BILL-002**
   - Vendor: Concrete Solutions
   - Amount: $75,000
   - Status: Pending
   - Date: 2024-11-10

---

## Testing Checklist

### Authentication Tests
- [ ] Admin login via UI
- [ ] Admin login via API
- [ ] Token refresh
- [ ] Logout
- [ ] Invalid credentials (should fail)

### CRUD Operations Tests
- [ ] Create organization
- [ ] Create project
- [ ] Create task
- [ ] Update project status
- [ ] Delete task comment
- [ ] List all projects

### Permission Tests (After roles configured)
- [ ] Owner can create projects
- [ ] PM can only edit assigned projects
- [ ] Bookkeeper cannot edit projects
- [ ] Client can only view own projects
- [ ] Subcontractor can only see assigned tasks

### Workflow Tests
- [ ] Create organization → Add users → Create project
- [ ] Create project → Add tasks → Assign to PM
- [ ] Create invoice → Record payment → Status updates
- [ ] Create lead → Create proposal → Convert to project
- [ ] Assign task → Complete task → Check notifications

### Automation Tests
- [ ] Task assignment sends notification
- [ ] Task completion updates project progress
- [ ] Invoice payment updates invoice status
- [ ] Budget alert at 90% spent
- [ ] Milestone completion notification

### API Tests
- [ ] GET /items/projects
- [ ] POST /items/projects
- [ ] PATCH /items/projects/:id
- [ ] DELETE /items/projects/:id
- [ ] GET /reports/dashboard
- [ ] GET /reports/financial-summary

### Real-time Tests
- [ ] WebSocket connection
- [ ] Real-time notification delivery
- [ ] Live project updates
- [ ] Task assignment alerts

---

## Security Notes

### Change These in Production!
```
❌ admin@sunbuild.com / SunBuildAdmin2024!
❌ SunBuild2024SecurePass!
❌ d41d8cd98f00b204e9800998ecf8427e-random-secret-key-32-chars-min
❌ e10adc3949ba59abbe56e057f20f883e-random-secret-key-32-chars-min
```

### Generate Secure Keys
```bash
# Generate random keys
openssl rand -base64 32

# Example output:
# wK8Y2xJ9mN3pQ7rT5vU8wX1zA4bC6dE9fH2gJ5kL7mN0pQ3rT6vU9wX2zA5bC8dE

# Use this for KEY and SECRET in docker-compose.yml
```

### Password Requirements
- Minimum 12 characters
- Mix of uppercase, lowercase, numbers, symbols
- No common words
- Different for each service

---

## Support

### If you can't login:
1. Check services are running: `docker-compose ps`
2. Check logs: `docker-compose logs directus`
3. Reset admin password via database:
```bash
docker exec -it sunbuild-postgres psql -U postgres -d sunbuild
UPDATE directus_users SET password = 'new_hashed_password' WHERE email = 'admin@sunbuild.com';
```

### If API returns 401:
1. Check token is valid (15 min expiry)
2. Refresh token
3. Login again

### If collections not visible:
1. Check user role has permissions
2. Verify in Directus admin: Settings → Roles & Permissions

---

**Last Updated:** November 20, 2025
**Platform Version:** 1.0.0
**Environment:** Development
