# SunBuild - Construction Management Platform

Full-stack construction management platform built with React (frontend) and Directus (backend).

## 🚀 Deployment to Railway

This project is configured for easy deployment to Railway with separate backend and frontend services.

### Architecture

- **Frontend**: React + Vite (Port 5173)
- **Backend**: Directus CMS (Port 8055)
- **Database**: PostgreSQL (auto-provisioned by Railway)

### Deployment Steps

#### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit - SunBuild platform"
git remote add origin https://github.com/YOUR_USERNAME/sunbuild.git
git push -u origin main
```

#### 2. Create Railway Project

1. Go to [Railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Connect your GitHub account
5. Select the `sunbuild` repository

#### 3. Deploy Backend (Directus)

1. In Railway, click "New Service"
2. Select "GitHub Repo" → Choose your repo
3. Set **Root Directory**: `backend`
4. Add PostgreSQL database:
   - Click "+ New"
   - Select "Database" → "PostgreSQL"
   - Railway will auto-provision and connect it

5. Set Environment Variables for Backend:
   ```
   KEY=<generate-random-32-char-string>
   SECRET=<generate-random-32-char-string>
   ADMIN_EMAIL=admin@sunbuild.com
   ADMIN_PASSWORD=<strong-password>
   DB_CLIENT=pg
   DB_HOST=${{Postgres.PGHOST}}
   DB_PORT=${{Postgres.PGPORT}}
   DB_DATABASE=${{Postgres.PGDATABASE}}
   DB_USER=${{Postgres.PGUSER}}
   DB_PASSWORD=${{Postgres.PGPASSWORD}}
   PUBLIC_URL=${{RAILWAY_PUBLIC_DOMAIN}}
   CORS_ENABLED=true
   CORS_ORIGIN=*
   ```

6. Deploy backend
7. Wait for deployment to complete
8. Copy the public URL (e.g., `https://sunbuild-backend-production.up.railway.app`)

#### 4. Apply Database Schema

After backend is deployed, apply the database schema:

```bash
# From Railway dashboard, go to PostgreSQL service
# Click "Connect" and copy the DATABASE_URL
# Or use Railway CLI:
railway link
railway run psql < backend/schema.sql
```

#### 5. Deploy Frontend

1. In Railway, click "New Service"
2. Select "GitHub Repo" → Choose your repo (again)
3. Set **Root Directory**: (leave empty, use root)
4. Set Environment Variables for Frontend:
   ```
   VITE_API_URL=https://your-backend-url.up.railway.app
   ```
5. Deploy frontend

#### 6. Configure Directus

1. Open backend URL in browser
2. Login with admin credentials
3. Configure:
   - Collections (import from schema)
   - Roles & Permissions
   - File storage
   - Email settings (optional)

### 🔐 Default Credentials

**Directus Admin:**
- URL: `https://your-backend-url.up.railway.app`
- Email: admin@sunbuild.com
- Password: (set during deployment)

### 📊 Database Tables

The schema creates 28 tables:
- organizations, organization_users
- projects, project_team, project_milestones
- tasks, task_comments, todos
- schedule_events, gantt_tasks
- rfis, rfi_attachments
- change_orders
- daily_logs
- vendors, invoices, invoice_line_items
- bills, bill_line_items
- payments, deposits
- leads, proposals, activities
- selections
- documents
- notifications
- ai_insights

### 🔧 Local Development

**Backend:**
```bash
cd backend
npm install
npm start
```

**Frontend:**
```bash
npm install
npm run dev
```

### 📝 Environment Variables

**Backend (.env):**
```env
KEY=your-secret-key
SECRET=your-secret-key
ADMIN_EMAIL=admin@sunbuild.com
ADMIN_PASSWORD=your-password
DB_CLIENT=pg
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=sunbuild
DB_USER=postgres
DB_PASSWORD=postgres
PUBLIC_URL=http://localhost:8055
CORS_ENABLED=true
CORS_ORIGIN=*
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:8055
```

### 🧪 Testing

After deployment:
1. Access frontend URL
2. Login with admin credentials
3. Create an organization
4. Create a project
5. Create tasks, invoices, etc.

### 📚 Documentation

- [Directus Docs](https://docs.directus.io)
- [Railway Docs](https://docs.railway.app)
- [Vite Docs](https://vitejs.dev)

### 🐛 Troubleshooting

**Backend not starting:**
- Check DATABASE_URL is set
- Verify schema was applied
- Check logs in Railway dashboard

**Frontend can't connect to backend:**
- Verify VITE_API_URL is correct
- Check CORS settings in backend
- Ensure backend is running

**Database connection issues:**
- Verify PostgreSQL service is running
- Check database credentials
- Ensure schema was applied correctly

### 📧 Support

For issues, please create a GitHub issue or contact support.

## License

Proprietary - All Rights Reserved
