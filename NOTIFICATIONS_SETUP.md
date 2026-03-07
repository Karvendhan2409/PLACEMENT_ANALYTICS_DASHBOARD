# Notifications System Setup Guide

## Overview
The Placement Analytics App now includes a comprehensive **Notifications System** with both **in-app** and **email notifications** capabilities.

## Features Implemented

### ✅ In-App Notifications
- Real-time notification center with badge showing unread count
- Notification types:
  - `student_added` - When a new student is added
  - `student_updated` - When student information is modified
  - `student_placed` - When a student gets placed
  - `company_added` - When a new company is added to the system
- Mark notifications as read/unread
- Delete individual notifications
- Clear all notifications
- Auto-refresh unread count every 30 seconds

### ✅ Email Notifications
- Email sent for important events (especially placements)
- Beautiful HTML-formatted emails
- Configurable email service (Gmail, custom SMTP, etc.)
- Optional action links in emails
- User-level control (emailNotificationsEnabled flag)

### ✅ Database
- `Notification` model with automatic cleanup (expires after 30 days)
- TTL index for automatic deletion of old notifications
- User association for personalized notifications

---

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

This will install `nodemailer` (already added to package.json)

### 2. Environment Configuration

Create a `.env` file in the `backend` folder with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/placement-analytics
JWT_SECRET=your-secret-key-here

# Server
PORT=5000
NODE_ENV=development

# Email Configuration
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@placement-analytics.com
```

### 3. Email Service Configuration

#### **Option A: Using Gmail (Recommended for Testing)**

1. Enable 2-Step Verification (if not already enabled)
2. Go to: https://myaccount.google.com/apppasswords
3. Create an "App Password" for Mail
4. Copy the 16-character password
5. Use this password in `.env`:
   ```env
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```

#### **Option B: Using Custom SMTP Server**

```env
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your-email@example.com
EMAIL_PASSWORD=your-password
```

#### **Option C: Disable Email (Development Only)**

Simply don't set the email variables. Email notifications will be skipped with a console log.

### 4. Verify Backend Setup

```bash
cd backend
npm start
```

You should see:
```
Email service is ready to send messages
Server running on http://localhost:5000
```

---

## Frontend Setup

The frontend components are already integrated:

1. **NotificationCenter.js** - New notification center component
2. **Updated Header.js** - Now includes notification bell icon

The notification center will:
- Display unread notification count in a badge
- Show notification popover when clicked
- Fetch notifications from the API
- Allow marking as read, deleting, and clearing

### No Additional Frontend Configuration Needed
The frontend is pre-configured to use the API endpoints.

---

## API Endpoints

### Notification Routes (`/api/notifications`)

#### Get Notifications
```
GET /api/notifications?limit=50&skip=0&unreadOnly=false
Authorization: Bearer {token}
```

#### Get Unread Count
```
GET /api/notifications/unread-count
Authorization: Bearer {token}
```

#### Mark as Read
```
PUT /api/notifications/{id}/read
Authorization: Bearer {token}
```

#### Mark All as Read
```
PUT /api/notifications/mark-all/read
Authorization: Bearer {token}
```

#### Delete Notification
```
DELETE /api/notifications/{id}
Authorization: Bearer {token}
```

#### Clear All Notifications
```
DELETE /api/notifications
Authorization: Bearer {token}
```

---

## How Notifications Are Triggered

### 1. Student Added
**Trigger:** POST `/api/students/add`
- Notifies all users
- In-app only (no email)

### 2. Student Updated
**Trigger:** PUT `/api/students/update/:id`
- Notifies all users when placement status changes
- Email sent only for placement (student_placed)
- In-app only for other updates

### 3. Company Added
**Trigger:** POST `/api/companies/add`
- Notifies all users when a new company joins
- In-app only (no email)

---

## User Model Extension

The `User` model now includes:
```javascript
emailNotificationsEnabled: {
  type: Boolean,
  default: true,
}
```

Users can disable email notifications by updating this field.

---

## Database Schema

### Notification Schema
```javascript
{
  userId: ObjectId,           // Reference to User
  type: String,               // student_added, student_updated, student_placed, company_added
  title: String,              // "New Student Added"
  message: String,            // "John Doe has been added..."
  relatedId: ObjectId,        // ID of resource
  relatedType: String,        // "Student" or "Company"
  read: Boolean,              // Default: false
  emailSent: Boolean,         // Default: false
  createdAt: Date,            // Default: now
  expiresAt: Date,            // Auto-cleanup after 30 days
}
```

---

## Testing the Notifications

### 1. Test In-App Notifications (No Email Setup Required)

1. Start both backend and frontend:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start

   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

2. Login to the app
3. Click the **notification bell icon** in the header (should show 0 unread)
4. Add a new student from another browser/user
5. Refresh or wait 30 seconds - you should see a notification

### 2. Test Email Notifications (With Email Setup)

1. Ensure `.env` file is properly configured with email credentials
2. Update a student's placement status to "Placed"
3. Check your inbox for an email notification
4. Email will include:
   - Student's name
   - Company name
   - Package amount
   - Link to view details (if configured)

---

## Troubleshooting

### Email Not Sending?

1. Check logs for error messages in console
2. Verify `.env` variables are correctly set
3. For Gmail: Ensure "Less secure app access" is enabled or use App Passwords
4. Test email configuration with a simple script

### Notifications Not Appearing?

1. Check browser console for API errors
2. Verify JWT token is valid
3. Check MongoDB connection
4. Ensure Notification routes are registered in server.js

### "Email service not configured" Warning?

This is normal! It means email variables aren't set. In-app notifications will still work.

---

## Configuration Examples

### Complete `.env` for Production (With Email)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placement-analytics
JWT_SECRET=your-very-secure-secret-key-12345
PORT=5000
NODE_ENV=production

EMAIL_SERVICE=gmail
EMAIL_USER=notifications@yourcompany.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
EMAIL_FROM=Placement Analytics <notifications@yourcompany.com>
```

### Development `.env` (Without Email)
```env
MONGODB_URI=mongodb://localhost:27017/placement-analytics
JWT_SECRET=dev-secret-key
PORT=5000
NODE_ENV=development
# Skip email variables for development
```

---

## Security Notes

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Use app-specific passwords** for Gmail instead of your main password
3. **Protect JWT_SECRET** - Use a strong, random string
4. **Email credentials** - Should never be shared or exposed
5. **CORS** is configured to allow frontend communication

---

## Future Enhancements

Potential improvements:
- [ ] SMS notifications using Twilio
- [ ] Push notifications for mobile
- [ ] Notification preferences (user channel selection)
- [ ] Notification frequency settings
- [ ] Notification templates customization
- [ ] Webhook integrations
- [ ] Real-time notifications using WebSockets
- [ ] Notification subscriptions by event type

---

## Support

For issues or questions about the notifications system, check:
1. Backend logs in terminal
2. Browser console for frontend errors
3. MongoDB notifications collection for data issues
4. Email service logs (Gmail: https://mail.google.com/mail/u/0/#activity)

Enjoy your enhanced Placement Analytics App with notifications! 🎉
