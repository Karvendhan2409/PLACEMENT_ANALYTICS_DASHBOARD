# Backend Environment Variables for Deployment

## For Render Deployment

Create these environment variables in Render dashboard:

### Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placement-analytics?retryWrites=true&w=majority

### JWT & Security
JWT_SECRET=your-super-secret-jwt-key-here-min-32-characters

### Server
PORT=5000
NODE_ENV=production

### CORS - Set your Vercel Frontend URL
FRONTEND_URL=https://your-frontend-name.vercel.app

### Email Service (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
EMAIL_FROM=noreply@placement-analytics.com

## For Frontend (Vercel) Environment Variables

### .env in frontend/ directory
REACT_APP_API_URL=https://your-render-service.onrender.com

## How to Generate Values

### JWT_SECRET
Use a secure random string. You can generate one with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### MongoDB URI (MongoDB Atlas)
1. Go to MongoDB Atlas
2. Click "Connect" on your cluster
3. Copy connection string
4. Format: mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority

### Gmail App Password
1. Go to myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer"
3. Google will generate a 16-character password
4. Use this password (without spaces) in EMAIL_PASSWORD
