# 🚂 Railway Deployment Instructions - SunBuild Platform

## ✅ Step-by-Step Deployment Guide

### 📦 Prerequisites
- ✅ Code pushed to GitHub: https://github.com/maanisingh/sunbuild-platform
- ✅ Railway account with token: `d3ebdd3f-d6c6-4f82-b7c4-fa22611380b8`

---

## 🎯 DEPLOYMENT PROCESS

### Step 1: Access Railway Dashboard

1. Go to: https://railway.app/dashboard
2. Login with your account (or use the token)

### Step 2: Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. If not connected, authorize Railway to access your GitHub
4. Select repository: **maanisingh/sunbuild-platform**

---

## 🗄️ PART 1: DEPLOY BACKEND (Directus)

### Step 3: Create Backend Service

1. After project is created, click **"+ New"**
2. Select **"GitHub Repo"**
3. Choose the **SunBuild** repository
4. **IMPORTANT**: Set **Root Directory** to: `backend`
5. Click **"Deploy"**

### Step 4: Add PostgreSQL Database

1. In the same project, click **"+ New"**
2. Select **"Database"** → **"Add PostgreSQL"**
3. Railway will automatically:
   - Provision a PostgreSQL database
   - Create connection environment variables
   - Link it to your project

### Step 5: Configure Backend Environment Variables

Click on the **backend service** → **Variables** tab → Add these variables:

```env
# REQUIRED - Generate these!
KEY=<GENERATE_32_CHAR_RANDOM_STRING>
SECRET=<GENERATE_32_CHAR_RANDOM_STRING>

# Admin Account
ADMIN_EMAIL=admin@sunbuild.com
ADMIN_PASSWORD=SunBuild2024Admin!

# Database (Use Railway's built-in variables)
DB_CLIENT=pg
DB_HOST=${{Postgres.PGHOST}}
DB_PORT=${{Postgres.PGPORT}}
DB_DATABASE=${{Postgres.PGDATABASE}}
DB_USER=${{Postgres.PGUSER}}
DB_PASSWORD=${{Postgres.PGPASSWORD}}

# Public URL (Railway auto-populates this)
PUBLIC_URL=${{RAILWAY_PUBLIC_DOMAIN}}

# CORS
CORS_ENABLED=true
CORS_ORIGIN=*

# Storage
STORAGE_LOCATIONS=local
STORAGE_LOCAL_ROOT=./uploads

# Email (Optional - configure later)
# EMAIL_TRANSPORT=smtp
# EMAIL_FROM=noreply@sunbuild.com
# EMAIL_SMTP_HOST=smtp.gmail.com
# EMAIL_SMTP_PORT=587
# EMAIL_SMTP_USER=your-email@gmail.com
# EMAIL_SMTP_PASSWORD=your-app-password
```

**To generate KEY and SECRET:**
```bash
# Run these commands on your server or use online tool
openssl rand -base64 32
```

### Step 6: Deploy Backend

1. Click **"Deploy"** or wait for auto-deployment
2. Wait 2-3 minutes for deployment to complete
3. Check **"Deployments"** tab for status
4. Once deployed, you'll see a **green checkmark** ✅

### Step 7: Get Backend URL

1. Go to **Settings** tab
2. Under **"Networking"**, click **"Generate Domain"**
3. Copy the URL (e.g., `https://sunbuild-backend-production-xxxx.up.railway.app`)
4. **SAVE THIS URL** - you'll need it for the frontend!

### Step 8: Apply Database Schema

**Option A: Using Railway CLI (Recommended)**
```bash
# On your server
export RAILWAY_TOKEN=d3ebdd3f-d6c6-4f82-b7c4-fa22611380b8
railway link
railway run psql < backend/schema.sql
```

**Option B: Using Database URL directly**
```bash
# Go to PostgreSQL service → Connect → Copy DATABASE_URL
# Then run:
psql "postgresql://username:password@host:port/database" -f backend/schema.sql
```

**Option C: Manual via Railway Dashboard**
1. Go to PostgreSQL service
2. Click **"Data"** tab
3. Click **"Query"**
4. Copy contents of `backend/schema.sql`
5. Paste and execute

### Step 9: Verify Backend is Running

Visit your backend URL in browser:
```
https://your-backend-url.up.railway.app
```

You should see the Directus login page! 🎉

---

## 🎨 PART 2: DEPLOY FRONTEND (React)

### Step 10: Create Frontend Service

1. In the same Railway project, click **"+ New"**
2. Select **"GitHub Repo"**
3. Choose the **SunBuild** repository again
4. **IMPORTANT**: Leave **Root Directory** EMPTY (uses project root)
5. Click **"Deploy"**

### Step 11: Configure Frontend Environment Variables

Click on the **frontend service** → **Variables** tab → Add:

```env
VITE_API_URL=https://your-backend-url.up.railway.app
```

**Replace `your-backend-url.up.railway.app` with your actual backend URL from Step 7!**

### Step 12: Deploy Frontend

1. Click **"Deploy"** or wait for auto-deployment
2. Wait 2-3 minutes
3. Check **"Deployments"** tab for status

### Step 13: Get Frontend URL

1. Go to **Settings** tab
2. Under **"Networking"**, click **"Generate Domain"**
3. Copy the URL (e.g., `https://sunbuild-production-xxxx.up.railway.app`)

### Step 14: Update CORS (If Needed)

If you get CORS errors, update backend variable:
```env
CORS_ORIGIN=https://your-frontend-url.up.railway.app
```

---

## 🎉 PART 3: TESTING & VERIFICATION

### Step 15: Test Backend (Directus Admin)

1. Visit: `https://your-backend-url.up.railway.app`
2. Login with:
   - Email: `admin@sunbuild.com`
   - Password: `SunBuild2024Admin!`
3. You should see the Directus admin panel ✅

### Step 16: Configure Directus Collections

**IMPORTANT: This step is crucial!**

In Directus Admin Panel:

1. **Data Model** tab → You should see all 28 tables
2. **Configure each collection**:
   - Click on each table
   - Set display template
   - Configure field types
   - Set up relationships

**Quick way:**
- Export collections from local Directus (if you have one running)
- Import into production Directus

### Step 17: Set Up Roles & Permissions

In Directus Admin:

1. Go to **Settings** → **Access Control** → **Roles**
2. Create 7 roles:
   - **Administrator** (already exists)
   - **Owner**
   - **Project Manager**
   - **Bookkeeper**
   - **Sales Manager**
   - **Subcontractor**
   - **Client**

3. For each role, configure **Permissions**:
   - Set CRUD permissions on each collection
   - Example: Clients can only READ their own projects

### Step 18: Test Frontend Application

1. Visit: `https://your-frontend-url.up.railway.app`
2. You should see the login page
3. Try logging in with admin credentials
4. Test navigation and features

### Step 19: Create Test Data

In Directus Admin, create:
1. An organization
2. A few users (different roles)
3. A test project
4. Some tasks
5. Test the frontend with this data

---

## 🔧 TROUBLESHOOTING

### Backend won't start?

**Check Logs:**
1. Go to backend service → **Deployments** → Click latest deployment
2. View logs for errors

**Common Issues:**
- Missing environment variables (KEY, SECRET, DB_*)
- Database not connected
- Schema not applied

### Frontend can't connect to backend?

**Check:**
1. `VITE_API_URL` is set correctly
2. Backend is running (visit the URL)
3. CORS is configured (`CORS_ORIGIN=*` or specific frontend URL)

### Database connection errors?

**Verify:**
1. PostgreSQL service is running
2. Database variables are using Railway's `${{Postgres.XX}}` format
3. Schema was applied successfully

### Page shows "Loading..." forever?

**Check:**
1. Browser console for errors (F12 → Console)
2. Network tab to see if API calls are being made
3. Backend logs for errors

---

## 📊 YOUR DEPLOYMENT URLS

After deployment, you'll have:

| Service | URL | Purpose |
|---------|-----|---------|
| **Backend (Directus)** | `https://sunbuild-backend-production-xxxx.up.railway.app` | API & Admin Panel |
| **Frontend (React)** | `https://sunbuild-production-xxxx.up.railway.app` | User Interface |
| **Database** | (Internal - via Railway) | PostgreSQL |

---

## 🔐 CREDENTIALS

**Admin Account:**
- URL: Your backend URL
- Email: `admin@sunbuild.com`
- Password: `SunBuild2024Admin!`

**Change password immediately after first login!**

---

## 📚 NEXT STEPS

After successful deployment:

1. ✅ Change admin password
2. ✅ Configure email settings (for notifications)
3. ✅ Create user roles and permissions
4. ✅ Create test organizations and projects
5. ✅ Test all features (projects, tasks, invoices, etc.)
6. ✅ Set up custom domain (optional)
7. ✅ Configure backups
8. ✅ Set up monitoring

---

## 🎯 SUCCESS CHECKLIST

- [ ] Backend deployed and running
- [ ] PostgreSQL database provisioned
- [ ] Database schema applied (28 tables)
- [ ] Backend environment variables set
- [ ] Can login to Directus admin
- [ ] Frontend deployed and running
- [ ] Frontend environment variable set (VITE_API_URL)
- [ ] Can access frontend login page
- [ ] CORS configured properly
- [ ] Directus collections visible
- [ ] Roles and permissions configured
- [ ] Test data created
- [ ] All features working

---

## 📞 SUPPORT

If you encounter issues:

1. Check Railway logs (most informative)
2. Verify all environment variables
3. Test backend API directly (using Postman/curl)
4. Check browser console for frontend errors
5. Review the comprehensive documentation files in the repo

---

## 🎊 CONGRATULATIONS!

Once all steps are complete, you'll have a fully functional construction management platform deployed on Railway!

**Total deployment time: ~30-45 minutes**

---

## 📝 NOTES

- Railway provides automatic SSL certificates
- Both services will auto-deploy on git push
- Database backups are handled by Railway
- Free tier has usage limits - monitor your usage
- Consider upgrading for production use

---

**Need help?** Review the other documentation files:
- `FULL_PLATFORM_IMPLEMENTATION_PLAN.md` - Complete technical details
- `DEPLOYMENT_README.md` - Additional deployment info
- `BACKEND_ARCHITECTURE_PLAN.md` - Architecture overview
