# SunBuild - Complete Railway Deployment Guide

## 🚀 PRODUCTION-READY DEPLOYMENT

This guide will help you deploy the complete SunBuild Construction Management Platform to Railway.

---

## ⚠️ IMPORTANT: Authentication Issue

The Railway token provided (`d3ebdd3f-d6c6-4f82-b7c4-fa22611380b8`) could not be authenticated. You have two options:

### Option 1: Login Manually
```bash
railway login
```
This will open your browser for authentication.

### Option 2: Get a New API Token
1. Go to https://railway.app/account/tokens
2. Generate a new token
3. Use it with: `export RAILWAY_TOKEN=<your-new-token>`

---

## 📋 PRE-DEPLOYMENT CHECKLIST

All files have been prepared and are ready to deploy:

### Backend Files Created:
- ✅ `/root/sunbuild-backend/Dockerfile` - Production Directus container
- ✅ `/root/sunbuild-backend/.env.production` - Production environment variables
- ✅ `/root/sunbuild-backend/nixpacks.toml` - Railway build configuration
- ✅ `/root/sunbuild-backend/.dockerignore` - Optimized Docker build
- ✅ `/root/sunbuild-backend/database/schema.sql` - Complete database schema (28 tables)

### Frontend Files Created/Updated:
- ✅ `/root/sunbuild/.env.production` - Production API URL configuration
- ✅ `/root/sunbuild/nixpacks.toml` - Railway build configuration
- ✅ `/root/sunbuild/package.json` - Added start script for Railway
- ✅ `/root/sunbuild/vite.config.js` - Configured for production hosting

### Security Credentials Generated:
- ✅ KEY: `HVJeJueCVQEtrjGrCHutRsGTrMtV69/VupK05JC9PZs=`
- ✅ SECRET: `qKCMYMnHwlb4PUUHcA1rrKTvtwhlwJsZK36P5Jwgk5E=`
- ✅ ADMIN_PASSWORD: `SunBuild2024!Admin@aa9db323`

---

## 🎯 DEPLOYMENT STEPS

### STEP 1: Authenticate with Railway

```bash
# Option A: Browser login
railway login

# Option B: Use API token
export RAILWAY_TOKEN=<your-actual-token>
railway whoami  # Verify authentication
```

### STEP 2: Create Railway Project

```bash
cd /root/sunbuild
railway init
# Enter project name: sunbuild
# Select: Create a new project
```

### STEP 3: Add PostgreSQL Database

```bash
railway add --database postgres
# Railway will automatically provision PostgreSQL 15
```

Wait for the database to be ready, then get the connection details:

```bash
railway variables
# Look for DATABASE_URL
```

### STEP 4: Deploy Backend (Directus)

```bash
cd /root/sunbuild-backend

# Create a new service for backend
railway service create backend

# Link to the backend service
railway service link backend

# Set environment variables
railway variables set KEY="HVJeJueCVQEtrjGrCHutRsGTrMtV69/VupK05JC9PZs="
railway variables set SECRET="qKCMYMnHwlb4PUUHcA1rrKTvtwhlwJsZK36P5Jwgk5E="
railway variables set ADMIN_EMAIL="admin@sunbuild.com"
railway variables set ADMIN_PASSWORD="SunBuild2024!Admin@aa9db323"
railway variables set DB_CLIENT="postgres"
railway variables set CORS_ENABLED="true"
railway variables set CORS_ORIGIN="true"
railway variables set CORS_CREDENTIALS="true"
railway variables set STORAGE_LOCATIONS="local"
railway variables set STORAGE_LOCAL_ROOT="./uploads"
railway variables set WEBSOCKETS_ENABLED="true"
railway variables set TELEMETRY="false"
railway variables set ACCESS_TOKEN_TTL="15m"
railway variables set REFRESH_TOKEN_TTL="7d"
railway variables set MAX_PAYLOAD_SIZE="50mb"
railway variables set LOG_LEVEL="info"

# Deploy the backend
railway up --detach

# Get the backend URL
railway domain
# This will generate a URL like: https://backend-production-xxxx.up.railway.app

# Or create a custom domain
railway domain add sunbuild-backend-production.up.railway.app
```

### STEP 5: Apply Database Schema

After the backend is deployed and running:

```bash
# Get the DATABASE_URL
export DATABASE_URL=$(railway variables get DATABASE_URL)

# Apply the schema
psql $DATABASE_URL -f /root/sunbuild-backend/database/schema.sql

# Or use Railway's run command
railway run psql -f database/schema.sql
```

Verify the schema was applied:

```bash
railway run psql -c "\dt"
# Should show 28 tables
```

### STEP 6: Configure Directus Collections

1. Open the Directus admin panel at your backend URL
2. Login with:
   - Email: `admin@sunbuild.com`
   - Password: `SunBuild2024!Admin@aa9db323`

3. Directus should automatically detect all 28 tables from the schema

4. Configure roles and permissions:
   - Go to Settings → Roles & Permissions
   - Create roles: Owner, Project Manager, Bookkeeper, Sales Manager, Superintendent, Subcontractor, Client
   - Set appropriate permissions for each role

### STEP 7: Deploy Frontend (React)

```bash
cd /root/sunbuild

# Create a new service for frontend
railway service create frontend

# Link to the frontend service
railway service link frontend

# Set the backend API URL (use the URL from Step 4)
railway variables set VITE_API_URL="https://backend-production-xxxx.up.railway.app"

# Deploy the frontend
railway up --detach

# Get the frontend URL
railway domain
# This will generate a URL like: https://frontend-production-xxxx.up.railway.app
```

### STEP 8: Update CORS Configuration

Now that you have the frontend URL, update the backend CORS settings:

```bash
cd /root/sunbuild-backend
railway service link backend

# Update CORS to allow your frontend domain
railway variables set CORS_ORIGIN="https://frontend-production-xxxx.up.railway.app"

# Redeploy backend to apply changes
railway up --detach
```

### STEP 9: Verify Deployment

1. **Backend Health Check**:
   ```bash
   curl https://backend-production-xxxx.up.railway.app/server/health
   # Should return: {"status":"ok"}
   ```

2. **Frontend Access**:
   Open your frontend URL in a browser: `https://frontend-production-xxxx.up.railway.app`

3. **Test Login**:
   - Email: `admin@sunbuild.com`
   - Password: `SunBuild2024!Admin@aa9db323`

### STEP 10: Create Test Data

Use the Directus admin panel to create:

1. **Organization**:
   ```
   POST /items/organizations
   {
     "name": "Demo Construction Company",
     "email": "info@democonstruction.com",
     "status": "active",
     "phone": "555-0100",
     "address": "123 Main St",
     "city": "San Francisco",
     "state": "CA",
     "zip_code": "94102"
   }
   ```

2. **Test Users** (for all 7 roles):
   - Owner: `owner@test.com`
   - Project Manager: `pm@test.com`
   - Bookkeeper: `bookkeeper@test.com`
   - Sales Manager: `sales@test.com`
   - Superintendent: `superintendent@test.com`
   - Subcontractor: `sub@test.com`
   - Client: `client@test.com`

3. **Sample Project**:
   ```
   POST /items/projects
   {
     "organization_id": "<org-id>",
     "project_name": "Sunset Residence",
     "project_number": "PRJ-2024-001",
     "description": "Luxury home construction",
     "status": "in_progress",
     "start_date": "2024-01-15",
     "end_date": "2024-12-31",
     "budget": 500000,
     "location": "123 Sunset Blvd, Los Angeles, CA"
   }
   ```

---

## 🧪 TESTING CHECKLIST

Test all major features:

- [ ] ✅ User login (all roles)
- [ ] ✅ Organization management
- [ ] ✅ Project creation and editing
- [ ] ✅ Task assignment
- [ ] ✅ Schedule/Calendar view
- [ ] ✅ RFI creation and management
- [ ] ✅ Change orders
- [ ] ✅ Daily logs
- [ ] ✅ Invoice creation
- [ ] ✅ Payment tracking
- [ ] ✅ Lead management
- [ ] ✅ Proposals
- [ ] ✅ Client selections
- [ ] ✅ Document upload
- [ ] ✅ Notifications
- [ ] ✅ Real-time updates

---

## 🔧 TROUBLESHOOTING

### Backend won't start
```bash
# Check logs
railway logs

# Verify environment variables
railway variables

# Check database connection
railway run psql -c "SELECT version();"
```

### Frontend can't connect to backend
1. Verify CORS settings in backend
2. Check VITE_API_URL is set correctly
3. Verify backend is accessible:
   ```bash
   curl https://backend-production-xxxx.up.railway.app/server/ping
   ```

### Database schema not applied
```bash
# Re-apply schema
railway run psql -f database/schema.sql

# Check tables
railway run psql -c "\dt"
```

### Build failures
```bash
# Check build logs
railway logs --deployment

# Verify nixpacks.toml is present
# Verify package.json has correct scripts
```

---

## 📊 MONITORING

Monitor your deployment:

```bash
# View logs in real-time
railway logs --follow

# Check service status
railway status

# View metrics
railway open  # Opens Railway dashboard
```

---

## 💰 COST ESTIMATION

Railway pricing:
- **Hobby Plan**: $5/month + usage
- **Pro Plan**: $20/month + usage

Estimated monthly cost for SunBuild:
- PostgreSQL: ~$5-10
- Backend (Directus): ~$5-10
- Frontend (Static): ~$0-5
- **Total**: ~$10-25/month

---

## 🎉 SUCCESS CRITERIA

Your deployment is complete when:

✅ Backend responds at `/server/health`
✅ Frontend loads in browser
✅ Admin can login to Directus
✅ Admin can login to frontend
✅ Can create an organization
✅ Can create a project
✅ Can create tasks
✅ Can create invoices
✅ Real-time notifications work
✅ File uploads work

---

## 🔐 PRODUCTION CREDENTIALS

Save these credentials securely:

**Directus Admin:**
- URL: `https://backend-production-xxxx.up.railway.app`
- Email: `admin@sunbuild.com`
- Password: `SunBuild2024!Admin@aa9db323`

**Database:**
- Connection string available via: `railway variables get DATABASE_URL`

**API Keys:**
- KEY: `HVJeJueCVQEtrjGrCHutRsGTrMtV69/VupK05JC9PZs=`
- SECRET: `qKCMYMnHwlb4PUUHcA1rrKTvtwhlwJsZK36P5Jwgk5E=`

---

## 📞 NEXT STEPS

After successful deployment:

1. **Configure Email** (Optional):
   ```bash
   railway variables set EMAIL_TRANSPORT="smtp"
   railway variables set EMAIL_SMTP_HOST="smtp.gmail.com"
   railway variables set EMAIL_SMTP_PORT="587"
   railway variables set EMAIL_SMTP_USER="your-email@gmail.com"
   railway variables set EMAIL_SMTP_PASSWORD="your-app-password"
   ```

2. **Custom Domain** (Optional):
   ```bash
   # Add custom domain
   railway domain add sunbuild.alexandratechlab.com

   # Configure DNS:
   # Add CNAME: sunbuild -> frontend-production-xxxx.up.railway.app
   ```

3. **Enable Redis** (Optional, for better performance):
   ```bash
   railway add redis
   railway variables set CACHE_ENABLED="true"
   railway variables set CACHE_STORE="redis"
   railway variables set REDIS="${REDIS_URL}"
   ```

4. **Configure S3 Storage** (Optional):
   ```bash
   railway variables set STORAGE_LOCATIONS="s3"
   railway variables set STORAGE_S3_BUCKET="sunbuild-files"
   railway variables set STORAGE_S3_KEY="your-access-key"
   railway variables set STORAGE_S3_SECRET="your-secret-key"
   railway variables set STORAGE_S3_REGION="us-east-1"
   ```

---

## 🔄 ALTERNATIVE DEPLOYMENT SCRIPT

If you prefer, here's a complete automated script:

```bash
#!/bin/bash
# deploy-to-railway.sh

set -e

echo "🚀 Deploying SunBuild to Railway..."

# Check authentication
if ! railway whoami &> /dev/null; then
    echo "❌ Not authenticated with Railway"
    echo "Please run: railway login"
    exit 1
fi

# Deploy Backend
echo "📦 Deploying Backend..."
cd /root/sunbuild-backend
railway service create backend || railway service link backend
railway variables set KEY="HVJeJueCVQEtrjGrCHutRsGTrMtV69/VupK05JC9PZs="
railway variables set SECRET="qKCMYMnHwlb4PUUHcA1rrKTvtwhlwJsZK36P5Jwgk5E="
railway variables set ADMIN_EMAIL="admin@sunbuild.com"
railway variables set ADMIN_PASSWORD="SunBuild2024!Admin@aa9db323"
railway variables set DB_CLIENT="postgres"
railway variables set CORS_ENABLED="true"
railway variables set CORS_ORIGIN="true"
railway up --detach

# Get backend URL
BACKEND_URL=$(railway domain | grep -oP 'https://[^\s]+')
echo "✅ Backend deployed at: $BACKEND_URL"

# Apply database schema
echo "📊 Applying database schema..."
sleep 30  # Wait for backend to start
railway run psql -f database/schema.sql

# Deploy Frontend
echo "📦 Deploying Frontend..."
cd /root/sunbuild
railway service create frontend || railway service link frontend
railway variables set VITE_API_URL="$BACKEND_URL"
railway up --detach

# Get frontend URL
FRONTEND_URL=$(railway domain | grep -oP 'https://[^\s]+')
echo "✅ Frontend deployed at: $FRONTEND_URL"

# Update backend CORS
echo "🔧 Updating CORS configuration..."
cd /root/sunbuild-backend
railway service link backend
railway variables set CORS_ORIGIN="$FRONTEND_URL"

echo ""
echo "🎉 Deployment Complete!"
echo ""
echo "Backend: $BACKEND_URL"
echo "Frontend: $FRONTEND_URL"
echo ""
echo "Admin Login:"
echo "  Email: admin@sunbuild.com"
echo "  Password: SunBuild2024!Admin@aa9db323"
echo ""
```

Save this script and run:
```bash
chmod +x deploy-to-railway.sh
./deploy-to-railway.sh
```

---

## 📝 SUPPORT

If you encounter issues:

1. Check Railway logs: `railway logs`
2. Verify environment variables: `railway variables`
3. Check Railway status: https://status.railway.app
4. Railway documentation: https://docs.railway.app

---

**Generated:** 2025-11-20
**Platform:** SunBuild Construction Management v1.0
**Deployment Target:** Railway.app
