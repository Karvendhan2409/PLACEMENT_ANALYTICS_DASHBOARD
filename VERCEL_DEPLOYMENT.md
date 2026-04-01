# Vercel Deployment Guide

This guide will help you deploy the Placement Analytics Dashboard to Vercel.

## Prerequisites

1. A Vercel account (sign up at https://vercel.com)
2. Git installed and your code pushed to GitHub
3. MongoDB Atlas account (or any MongoDB service)
4. Your repository: https://github.com/Karvendhan2409/PLACEMENT_ANALYTICS_DASHBOARD

## Deployment Steps

### Step 1: Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Select "Import Git Repository"
4. Paste your GitHub repository URL: `https://github.com/Karvendhan2409/PLACEMENT_ANALYTICS_DASHBOARD`
5. Click "Import"

### Step 2: Configure Project Settings

1. **Framework Preset**: React will be auto-detected
2. **Root Directory**: Leave blank (default)
3. **Build Command**: Will be detected automatically as `npm run build` in the frontend folder
4. **Output Directory**: Leave blank or set to `frontend/build`

### Step 3: Set Environment Variables

In the Vercel dashboard, add these environment variables (Project Settings → Environment Variables):

- `MONGODB_URI` - Your MongoDB connection string (e.g., `mongodb+srv://username:password@cluster.mongodb.net/placement-analytics`)
- `JWT_SECRET` - A secure random string for JWT signing
- `NODE_ENV` - Set to `production`
- `EMAIL_SERVICE` - Your email service (e.g., `gmail`)
- `EMAIL_USER` - Your email address
- `EMAIL_PASSWORD` - Your app-specific password (not your actual password, especially for Gmail)
- `EMAIL_FROM` - Sender email address (e.g., `noreply@placement-analytics.com`)

### Step 4: Deploy

1. Click "Deploy" button
2. Wait for the deployment to complete (usually 2-5 minutes)
3. You'll get a deployment URL like `https://your-project.vercel.app`

## Post-Deployment Configuration

### Update Frontend API URL

The frontend currently uses `/api/*` paths. These will automatically be routed to the serverless functions due to the `vercel.json` configuration.

No changes are required - the setup is already configured!

### Test the Deployment

1. Visit your Vercel deployment URL
2. Test the login/register functionality
3. Check that API calls are working (open DevTools → Network tab)

## Troubleshooting

### "Cannot find module" errors

If you get module not found errors:
1. Ensure all `npm install` commands have been run in both `frontend/` and `backend/` directories
2. Check that all dependencies are listed in the respective `package.json` files

### MongoDB Connection Issues

1. Verify your `MONGODB_URI` is correct
2. Ensure your MongoDB Atlas IP whitelist includes Vercel's IP ranges (allow all IPs for testing)
3. Check that your MongoDB database is active

### API calls returning 404

1. Verify the `vercel.json` file is at the root level of your project
2. Check that the `api/index.js` file exists and is properly configured
3. Ensure routes are correctly defined in backend route files

## MongoDB Setup (if using MongoDB Atlas)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new project and cluster
3. Create a database user with a strong password
4. Whitelist your IP (or Vercel's entire IP range)
5. Get your connection string and format it as: `mongodb+srv://username:password@cluster.mongodb.net/placement-analytics?retryWrites=true&w=majority`

## Email Service Setup (Gmail)

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use this 16-character password as your `EMAIL_PASSWORD` in Vercel environment variables
4. Set `EMAIL_SERVICE` to `gmail` and `EMAIL_USER` to your email address

## Domain Configuration (Optional)

To use a custom domain:
1. Go to Project Settings → Domains in Vercel
2. Add your domain
3. Update your domain's DNS records according to Vercel's instructions

## Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [Express.js on Vercel](https://vercel.com/docs/frameworks/express)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## Next Steps

After successful deployment:
1. Test all features thoroughly
2. Monitor your deployment in Vercel Dashboard
3. Check logs in Vercel if issues arise
4. Set up a production MongoDB database
5. Configure proper email service for notifications

---

For questions or issues, check the Vercel logs (Deployments → View logs) for detailed error messages.
