# Authentication Setup Guide

## What's been created:

### Frontend:
- **Login.js** - Login page component with email/password fields
- **Register.js** - Registration page with name, email, password confirmation
- **Auth.css** - Beautiful styling for login/register pages
- Updated **App.js** - Now includes routing with protected dashboard routes
- Logout functionality in the dashboard header

### Backend:
- **User.js** - MongoDB User model with password hashing (bcrypt)
- **authRoutes.js** - Authentication endpoints:
  - POST `/api/auth/register` - Register new user
  - POST `/api/auth/login` - Login existing user
- Password validation and JWT token generation

## How to use:

### 1. Start the servers:

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm start
```

### 2. Test the authentication:

1. Go to `http://localhost:3000`
2. You'll be redirected to the login page
3. Click "Register here" to create a new account
4. Fill in name, email, password (min 6 characters)
5. After registration, you'll be logged in automatically
6. After login, you'll see the dashboard with your name in the header
7. Click "Logout" to go back to login page

## Environment Setup:

Create a `.env` file in the backend folder:
```
MONGODB_URI=mongodb://localhost:27017/placement-analytics
JWT_SECRET=your-secret-key-here
PORT=5000
```

## Security Features:

✅ Passwords are hashed using bcrypt
✅ JWT tokens for authentication
✅ Protected routes (dashboard requires login)
✅ Token expires in 7 days
✅ Password validation (min 6 characters)
✅ Email uniqueness check
✅ Error handling and validation

## Next Steps:

You might want to:
1. Add password reset functionality
2. Add email verification
3. Add admin roles/permissions
4. Protect student API routes with authentication middleware
5. Add profile page for users
