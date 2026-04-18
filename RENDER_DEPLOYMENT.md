# Render Deployment Guide for Backend

This guide will help you deploy the backend API to Render.

## Prerequisites

1. A Render account (sign up at https://render.com)
2. Git installed and your code pushed to GitHub
3. MongoDB Atlas account (or any MongoDB service)
4. Your GitHub repository

## Step 1: Create a Render Account

1. Go to https://render.com
2. Sign up with your GitHub account (recommended for easy deployment)

## Step 2: Deploy to Render

### Option A: Connect GitHub Repository (Recommended)

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** button
3. Select **"Web Service"**
4. Click **"Connect a repository"**
5. Search for and select your GitHub repository
6. Configure the service:
   - **Name**: `placement-analytics-backend` (or your preferred name)
   - **Environment**: `Node`
   - **Region**: Choose the closest to your users
   - **Branch**: `main` (or your default branch)
   - **Build Command**: `npm install --prefix backend`
   - **Start Command**: `node backend/server.js`
   - **Instance Type**: Free (or paid as needed)

### Option B: Manual Deployment

If you don't want to connect GitHub:
1. Click **"New +"** → **"Web Service"**
2. Paste your GitHub repository URL
3. Follow the same configuration steps

## Step 3: Add Environment Variables

1. After creating the service, go to **Environment** tab
2. Add the following environment variables:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placement-analytics?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=production
PORT=5000
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@placement-analytics.com
REACT_APP_API_URL=https://your-render-backend-url.onrender.com
```

To find your Render backend URL:
- Once deployed, it will be shown as: `https://[service-name].onrender.com`

## Step 4: Deploy

1. Click **"Create Web Service"**
2. Render will automatically build and deploy your backend
3. Check the **Logs** tab for deployment status
4. Your backend will be available at: `https://[service-name].onrender.com`

## Step 5: Update Frontend API Configuration

In your frontend environment, update the API base URL:

### Create `.env` file in `frontend/` directory:

```
REACT_APP_API_URL=https://your-render-backend-url.onrender.com
```

### Update `frontend/src/utils/apiConfig.js`:

Change the base URL from `http://127.0.0.1:5000` to your Render backend URL.

## Step 6: Redeploy Frontend on Vercel

After updating the frontend:
1. Push the changes to GitHub
2. Vercel will automatically rebuild and redeploy

## MongoDB Setup (If using MongoDB Atlas)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user with a strong password
4. Add Render's IP to the whitelist:
   - Go to Network Access
   - Click "Add IP Address"
   - For Render, either add `0.0.0.0/0` (allow all - for testing) or check Render's static IPs
5. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/placement-analytics?retryWrites=true&w=majority`

## Email Service Setup (Gmail)

1. Enable 2-factor authentication on Gmail
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use the 16-character password in `EMAIL_PASSWORD`
4. Set `EMAIL_SERVICE=gmail` and `EMAIL_USER=your-email@gmail.com`

## Testing the Deployment

### Test Backend API

```bash
# Replace with your Render backend URL
curl https://your-render-backend-url.onrender.com/api/auth/health

# Or test in browser
https://your-render-backend-url.onrender.com/api/auth/health
```

### Test Frontend to Backend Connection

1. Go to your Vercel frontend URL
2. Try to login/register
3. Open DevTools → Network tab
4. Check that API calls are going to your Render backend URL

## Troubleshooting

### Backend won't start

1. Check **Logs** in Render dashboard
2. Verify all environment variables are set
3. Ensure MongoDB connection string is correct
4. Check that port is set to `5000` or left to default

### CORS Errors

1. Update `backend/server.js` to allow your Vercel frontend URL:

```javascript
app.use(cors({
  origin: ["https://your-vercel-url.vercel.app", "http://localhost:3000"],
  credentials: true
}));
```

2. Redeploy backend by pushing to GitHub

### MongoDB Connection Failed

1. Verify connection string in `MONGODB_URI`
2. Check that IP whitelist allows Render's servers
3. Ensure database user has correct permissions

### Uploads Directory Issue

Render instances use ephemeral storage, so uploaded files will be lost after redeploy.

**Solution**: Use a cloud storage service like:
- AWS S3
- Google Cloud Storage
- Cloudinary (for images)
- MongoDB GridFS (for storing in database)

Update your routes to use one of these services.

## Deployment URLs

After successful deployment:

- **Backend API**: `https://[service-name].onrender.com`
- **Frontend**: `https://[your-vercel-project].vercel.app`
- **Dashboard**: `https://[your-vercel-project].vercel.app/dashboard`

## Auto-Redeploy on Push

Render automatically redeploys when you push to GitHub (if using GitHub integration).

To disable/enable:
1. Go to **Settings** tab in Render dashboard
2. Scroll to **Auto-Deploy**
3. Toggle on/off as needed

## Additional Resources

- [Render Documentation](https://render.com/docs)
- [Render Environment Variables](https://render.com/docs/environment-variables)
- [Render Node.js Deployment](https://render.com/docs/deploy-node)
- [Troubleshooting Render Deployments](https://render.com/docs/troubleshooting)
