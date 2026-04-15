# Placement Analytics Dashboard - Complete Workflow

## 🔄 Overall Application Workflow

---

## 1. **USER AUTHENTICATION WORKFLOW**

### 1.1 **New User Registration**
```
START
  ↓
User visits /register page
  ↓
Enter: Name, Email, Password, Confirm Password
  ↓
System validates:
  • All fields filled
  • Passwords match (min 6 characters)
  • Email format valid
  • Email not already registered
  ↓
If validation fails → Show error message → User corrects & resubmits
  ↓
If validation passes:
  • Password hashed using bcryptjs
  • User record created in MongoDB
  ↓
JWT token generated (valid 7 days)
  ↓
User redirected to /login
  ↓
END
```

### 1.2 **User Login**
```
START
  ↓
User visits /login page
  ↓
Enter: Email, Password
  ↓
System searches for user in database
  ↓
If user not found → Show "Invalid credentials" → User retries
  ↓
If user found:
  • Compare entered password with hashed password
  ↓
If password invalid → Show error → User retries
  ↓
If password valid:
  • Generate JWT token (expires in 7 days)
  • Store token in localStorage as "authToken"
  • Store user info in localStorage as "user"
  • Get user role (student/admin/placement_officer)
  ↓
Redirect to /dashboard
  ↓
END
```

### 1.3 **Protected Route Access**
```
User tries to access protected route (e.g., /dashboard)
  ↓
System checks:
  • Does authToken exist in localStorage?
  • Is token still valid (not expired)?
  ↓
If NO token or expired → Redirect to /login
  ↓
If token valid:
  • Verify token signature using JWT_SECRET
  • Extract userId from token
  ↓
If verification fails → Clear storage & redirect to /login
  ↓
If verification passes → Allow access to route
  ↓
END
```

### 1.4 **User Logout**
```
User clicks "Logout" in header
  ↓
Remove "authToken" from localStorage
  ↓
Remove "user" data from localStorage
  ↓
Clear user state in React
  ↓
Redirect to /login page
  ↓
END
```

---

## 2. **STUDENT MANAGEMENT WORKFLOW**

### 2.1 **View Student Dashboard**
```
START
  ↓
User logged in → visits /dashboard
  ↓
System makes GET request to /api/students/all
  ↓
Send Authorization header with JWT token
  ↓
Backend server:
  • Verifies token
  • Fetches all students from MongoDB
  • Applies filters (if any):
    - placed: true/false filter
    - search: filter by name
    - minLPA: minimum salary filter
    - maxLPA: maximum salary filter
  ↓
Returns filtered student list as JSON
  ↓
Frontend displays students in table format with:
  • Student name, branch, year
  • Current company (if placed)
  • Package (salary)
  • Placement status badge
  ↓
User can: Search, Filter, Paginate through results
  ↓
END
```

### 2.2 **Add New Student**
```
START
  ↓
User clicks "Add Student" → navigates to /add-student
  ↓
Display empty form with fields:
  • Name, Branch, Year
  • GPA, 10th Marks, 12th Marks
  • Skills (array input)
  • Projects (array input)
  • Company (optional)
  • Package (optional)
  ↓
User fills form and uploads files:
  • Resume (PDF)
  • Interview Experience (PDF)
  • Profile Image
  ↓
Form validation on client:
  • Required fields filled
  • Numbers are valid
  • Files are proper format
  ↓
If validation fails → Show error message → User corrects
  ↓
If validation passes:
  • Prepare FormData with all fields
  • Send POST request to /api/students
  • Include Authorization header with token
  ↓
Backend processes:
  • Multer saves uploaded files to /uploads directory
  • Extract file paths
  • Create Student document in MongoDB
  • Return created student with ID
  ↓
Frontend receives response:
  • Show success message
  • Redirect to /dashboard
  ↓
New student appears in list
  ↓
END
```

### 2.3 **View Student Details**
```
START
  ↓
User clicks on student in dashboard table
  ↓
Navigate to /student/:id
  ↓
System makes GET request to /api/students/:id
  ↓
Backend sends Student document with all fields:
  • Academic info (GPA, marks)
  • Skills, Projects, Companies attended
  • Placement journey (timeline)
  • Company details (if placed)
  ↓
Frontend displays detai profile page with:
  • Profile photo
  • Personal & academic info
  • Skills & projects list
  • Interview experiences
  • Downloadable resume
  • Placement journey timeline
  ↓
User can: Download files, Go back, Edit profile
  ↓
END
```

### 2.4 **Edit Student Information**
```
START
  ↓
User clicks "Edit" on student profile → navigates to /edit-student/:id
  ↓
System makes GET request to /api/students/:id
  ↓
Fetch student data from database
  ↓
Pre-populate form with existing student data
  ↓
User modifies fields:
  • Update name, company, package, etc.
  • Add new skills or projects
  • Upload new resume or documents
  ↓
Form validation (same as Add Student)
  ↓
If validation passes:
  • Send PUT request to /api/students/:id
  • Send updated data with files
  ↓
Backend processes:
  • Update Student document in MongoDB
  • Replace old files with new files (if provided)
  • Return updated student
  ↓
Frontend shows success message
  ↓
Redirect to student profile
  ↓
Changes visible in dashboard
  ↓
END
```

### 2.5 **Delete Student**
```
START
  ↓
User clicks "Delete" button on dashboard
  ↓
Show confirmation dialog: "Are you sure?"
  ↓
If user cancels → Close dialog, stay on page
  ↓
If user confirms:
  • Send DELETE request to /api/students/:id
  • Include Authorization header
  ↓
Backend processes:
  • Delete Student document from MongoDB
  • Delete associated files from /uploads
  • Return success response
  ↓
Frontend refreshes student list
  ↓
Deleted student no longer appears
  ↓
Show "Student deleted" toast notification
  ↓
END
```

---

## 3. **ANALYTICS & STATISTICS WORKFLOW**

### 3.1 **View Dashboard Statistics**
```
START
  ↓
User logged in → Dashboard page loads
  ↓
Right side: Display Analytics component
  ↓
System makes GET request to /api/students/stats
  ↓
Backend calculates:
  • Total number of students
  • Number of placed students
  • Placement percentage = (placed / total) × 100
  • Average package = sum of packages / placed count
  • Highest package = max package
  • Pass percentage (GPA >= 3.0)
  ↓
Return statistics as JSON
  ↓
Frontend displays stats in card format:
  ┌─────────────────────┐
  │ Placed Students     │ ▶ 85
  │ Placement Rate      │ ▶ 92%
  │ Average Package     │ ▶ 6.5 LPA
  │ Highest Package     │ ▶ 25 LPA
  └─────────────────────┘
  ↓
If loading → Show skeleton loaders
  ↓
If error → Show error message, retry option
  ↓
Stats auto-refresh when student data changes
  ↓
END
```

---

## 4. **COMPANY MANAGEMENT WORKFLOW**

### 4.1 **View All Companies**
```
START
  ↓
User clicks "Companies" → navigates to /companies
  ↓
System makes GET request to /api/companies/all
  ↓
Backend returns all Company documents
  ↓
Frontend displays companies in:
  • Card layout with:
    - Company logo
    - Company name
    - Industry, Location
    - Description (truncated)
    - View Details button
  ↓
User can:
  • Search by company name
  • Filter by industry/location
  • Sort alphabetically
  ↓
END
```

### 4.2 **Add New Company**
```
START
  ↓
User clicks "Add Company" → navigates to /add-company
  ↓
Display form with fields:
  • Company name (required, unique)
  • Website URL
  • Description
  • Logo upload
  • Location, Industry
  • Contact person info (name, email, phone, designation)
  • Hiring history (year, positions, placements, avg package)
  ↓
User fills all fields and uploads logo
  ↓
Form validation:
  • Required fields filled
  • Email format valid
  • Company name unique (checked with backend)
  ↓
If validation fails → Show error
  ↓
If validation passes:
  • Send POST request to /api/companies
  • Include company data and logo file
  ↓
Backend creates Company document
  ↓
Frontend redirects to /companies
  ↓
New company appears in list
  ↓
END
```

### 4.3 **View Company Details**
```
START
  ↓
User clicks on company card → navigates to /company/:id
  ↓
System makes GET request to /api/companies/:id
  ↓
Backend returns Company with all details including hiring history
  ↓
Frontend displays:
  • Company logo and description
  • Contact person details
  • Location and social media links
  • Hiring history table:
    ┌───────────────────────────────┐
    │ Year │ Positions │ Placements  │
    ├───────────────────────────────┤
    │ 2024 │ SDE, QA   │ 8 @ 7.5 LPA │
    │ 2023 │ QA, BA    │ 5 @ 6.2 LPA │
    └───────────────────────────────┘
  ↓
Show hiring trends/statistics
  ↓
User can: Edit, Delete, View timeline of hires
  ↓
END
```

### 4.4 **Edit Company**
```
START
  ↓
User clicks "Edit" on company profile → navigates to /edit-company/:id
  ↓
System fetches company data from /api/companies/:id
  ↓
Pre-populate form with existing company data
  ↓
User modifies fields:
  • Update description, contact info
  • Add/remove hiring history entries
  • Upload new logo
  ↓
Send PUT request to /api/companies/:id
  ↓
Backend updates Company document
  ↓
Frontend redirects to company profile
  ↓
Updated info visible immediately
  ↓
END
```

---

## 5. **SEARCH & FILTER WORKFLOW**

### 5.1 **Search for Student**
```
START
  ↓
User types in search box on dashboard
  ↓
System captures text input: e.g., "Rahul"
  ↓
Trigger: On input change (debounced 300ms)
  ↓
Send GET /api/students/all?search=Rahul
  ↓
Backend MongoDB query:
  • Search in student names
  • Case-insensitive matching
  • Partial string matching
  ↓
Return matching students
  ↓
Frontend updates table with results
  ↓
If no matches → Show "No students found"
  ↓
END
```

### 5.2 **Filter by Status (Placed/Non-placed)**
```
START
  ↓
User selects filter button:
  • "All" (show all students)
  • "Placed" (only placed = true)
  • "Non-placed" (only placed = false)
  ↓
Send GET /api/students/all?placed=true/false
  ↓
Backend filters students by placement status
  ↓
Frontend displays filtered results
  ↓
END
```

### 5.3 **Filter by Salary Range**
```
START
  ↓
User enters Min LPA: 5, Max LPA: 10
  ↓
Send GET /api/students/all?minLPA=5&maxLPA=10
  ↓
Backend filters:
  • Only students with package >= 5 LPA
  • AND package <= 10 LPA
  ↓
Return filtered results
  ↓
Frontend displays results (students in salary range)
  ↓
END
```

### 5.4 **Combined Filters**
```
START
  ↓
User applies multiple filters simultaneously:
  • Status: Placed
  • Search: "Rahul"
  • Min LPA: 6
  • Max LPA: 15
  ↓
Send GET /api/students/all?placed=true&search=Rahul&minLPA=6&maxLPA=15
  ↓
Backend applies all filters (AND logic):
  • placed = true
  • AND name contains "Rahul"
  • AND 6 <= package <= 15
  ↓
Return intersected results
  ↓
Frontend displays matched students
  ↓
END
```

---

## 6. **NOTIFICATION WORKFLOW**

### 6.1 **Create Notification (Internal)**
```
START
  ↓
Event triggered:
  • New student placed
  • Company profile updated
  • Interview scheduled
  ↓
System calls createNotification service with:
  • userId or array of userIds (recipients)
  • type: "placement", "update", "alert"
  • title: "Rahul placed at Google"
  • message: "Congratulations!"
  • relatedId: student ID
  • relatedType: "student"
  ↓
Backend creates Notification document in MongoDB
  ↓
If sendEmail = true:
  • Fetch user email from User document
  • Compose email body with HTML template
  • Send email via email service
  ↓
User receives in-app notification
  ↓
(Optional) User receives email notification
  ↓
END
```

### 6.2 **View Notifications**
```
START
  ↓
User clicks notification bell icon in header
  ↓
Open notification dropdown panel
  ↓
System makes GET /api/notifications
  ↓
Backend returns unread notifications for user
  ↓
Frontend displays:
  • Latest notifications first
  • Notification type icon
  • Title and message
  • Timestamp (e.g., "2 hours ago")
  • Unread badge dot
  ↓
User can:
  • Click notification → Navigate to related resource
  • Mark as read → Status updates
  • Delete notification → Removed from list
  ↓
END
```

### 6.3 **Mark Notification as Read**
```
START
  ↓
User clicks on notification in dropdown
  ↓
System sends PATCH /api/notifications/:id/read
  ↓
Backend updates Notification:
  • Set read = true
  • Set readAt = current timestamp
  ↓
Frontend removes unread badge
  ↓
User is navigated to related resource (student/company)
  ↓
END
```

---

## 7. **FILE UPLOAD WORKFLOW**

### 7.1 **Resume Upload**
```
START
  ↓
User selects resume file (PDF, DOC, DOCX)
  ↓
System validates:
  • File size < 5MB
  • File type is document
  ↓
If invalid → Show error message
  ↓
If valid:
  • File sent to backend via multipart/form-data
  • Multer middleware processes upload
  • File saved to /uploads/resumes/ directory
  • File path/name stored in Student document
  ↓
Resume accessible via: /uploads/resumes/[filename]
  ↓
User can download resume from student profile
  ↓
Clicking download link serves file
  ↓
END
```

### 7.2 **Interview Experience PDF Upload**
```
START
  ↓
User selects interview experience PDF
  ↓
Validate: file type = PDF, size < 10MB
  ↓
Send to backend with FormData
  ↓
Multer saves to /uploads/interview_experiences/
  ↓
Path stored in Student.interviewExperiencePdf
  ↓
File served from /uploads directory
  ↓
END
```

### 7.3 **Profile Image Upload**
```
START
  ↓
User selects image file (JPG, PNG)
  ↓
Validate: Image format, size < 2MB
  ↓
Optional: Compress image on frontend
  ↓
Send to backend as multipart/form-data
  ↓
Multer saves to /uploads/[folder]/
  ↓
Path stored in Student.image
  ↓
Image displayed in UI with thumbnail
  ↓
END
```

---

## 8. **DATA FLOW SEQUENCE**

### Request-Response Cycle (Example: View Dashboard)

```
Frontend (React)              Backend (Express)            Database (MongoDB)
    │                              │                            │
    ├─ User logs in ────────────────>│                            │
    │                          (JWT Token)                        │
    │<─ Token returned ─────────────│                            │
    │                                                             │
    ├─ Navigate to dashboard        │                            │
    │                                                             │
    ├─ GET /api/students/all ───────>│                            │
    │   (with Auth token)            ├─ Verify token             │
    │                                │                            │
    │                                ├─ Query: Find all ────────>│
    │                                │   students                 │
    │                                │                            │
    │                                │<─ Return student docs ────│
    │                                │                            │
    │                                ├─ Apply filters            │
    │                                │ (search, status, salary)   │
    │                                │                            │
    │<─ JSON array ──────────────────│                            │
    │   [students]                                                │
    │                                                             │
    ├─ Parse JSON                                                │
    │                                                             │
    ├─ Update React state                                        │
    │                                                             │
    └─ Render UI (table)

```

---

## 9. **ERROR HANDLING WORKFLOW**

### 9.1 **API Error Response**
```
START
  ↓
Client sends request
  ↓
Backend error occurs:
  • Authentication failed (401)
  • Permission denied (403)
  • Resource not found (404)
  • Server error (500)
  ↓
Error middleware catches exception
  ↓
Format error response:
  {
    message: "User not found",
    statusCode: 404
  }
  ↓
Send error response to frontend
  ↓
Frontend displays error message to user
  ↓
Options: Retry, Go back, Try different action
  ↓
END
```

### 9.2 **Client-Side Form Validation**
```
START
  ↓
User submits form
  ↓
Frontend validates:
  • Required fields not empty
  • Email format valid
  • Password strength
  • Number ranges valid
  • File size/type valid
  ↓
If validation fails → Display inline error messages
  ↓
User cannot submit form
  ↓
If validation passes → Send to backend
  ↓
Backend performs additional validation
  ↓
END
```

---

## 10. **COMPLETE USER JOURNEY**

### Scenario: Placement Officer adds student placement data

```
┌──────────────────────────────────────────────────────────────┐
│                     START                                     │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 1. Placement Officer visits website                          │
│    → Opens http://localhost:3000                             │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 2. NOT LOGGED IN → Redirected to /login                      │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 3. Enters credentials:                                       │
│    Email: officer@college.edu                                │
│    Password: ••••••••                                        │
└──────────────────────────────────────────────────────────────┘
                          ↓
                  [System validates]
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 4. LOGIN SUCCESS                                             │
│    → JWT token saved in localStorage                         │
│    → Redirected to /dashboard                                │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 5. DASHBOARD PAGE LOADS                                      │
│    → Analytics cards show:                                   │
│      • 120 Total Students                                    │
│      • 105 Placed (87.5%)                                    │
│      • 6.8 LPA Avg Package                                   │
│    → Table shows all students                                │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 6. Officer clicks "Add Student"                              │
│    → Navigates to /add-student                               │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 7. FILLS STUDENT FORM:                                       │
│    Name: Rahul Sharma                                        │
│    Branch: CSE                                               │
│    Year: 2024                                                │
│    GPA: 8.5                                                  │
│    Company: Google                                           │
│    Package: 25 LPA                                           │
│    Skills: Java, React, SQL                                  │
│    Uploads: Resume.pdf, Interview.pdf, Photo.jpg            │
└──────────────────────────────────────────────────────────────┘
                          ↓
                  [CLIENT VALIDATION]
                          ↓
      ✓ All fields filled ✓ Files are valid
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 8. SUBMIT FORM → POST to /api/students                       │
│    Headers: {Authorization: "Bearer [JWT_TOKEN]"}            │
└──────────────────────────────────────────────────────────────┘
                          ↓
                  [SERVER PROCESSING]
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 9. BACKEND:                                                  │
│    ✓ Token verified                                          │
│    ✓ Multer saves files to /uploads/                         │
│    ✓ Creates Student document in MongoDB                     │
│    ✓ Returns created student with ID                         │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 10. FRONTEND RESPONSE:                                       │
│     ✓ Success notification shown                             │
│     ✓ Redirected to /dashboard                               │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 11. DASHBOARD UPDATED:                                       │
│     • New student "Rahul Sharma" appears in table            │
│     • Analytics recalculated:                                │
│       - Students: 121                                        │
│       - Placed: 106 (87.6%)                                  │
│       - Avg Package: 6.81 LPA (updated)                      │
│     • Notification: "New placement: Rahul @ Google"          │
│       (Sent to admin/other officers via email)               │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│ 12. Officer can now:                                         │
│     • View Rahul's profile (/student/[ID])                   │
│     • Edit his details (/edit-student/[ID])                  │
│     • Search for him by name                                 │
│     • Filter by placed status / salary                       │
│     • Download his resume                                    │
└──────────────────────────────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│                        END                                    │
└──────────────────────────────────────────────────────────────┘
```

---

## 11. **KEY WORKFLOWS SUMMARY TABLE**

| Workflow | Start Point | Process | End Point |
|----------|-------------|---------|-----------|
| **Registration** | /register form | Validate → Hash password → Create user | /login |
| **Login** | /login form | Verify credentials → Generate JWT | /dashboard |
| **Add Student** | /add-student form | Validate → Upload files → Save to DB | /dashboard |
| **View Student** | Dashboard table click | Fetch student data | /student/:id |
| **Edit Student** | Student profile edit button | Update fields → Save to DB | /student/:id |
| **View Analytics** | Dashboard | Fetch stats from backend | Display stats |
| **Search Student** | Dashboard search box | Query backend | Filtered table |
| **Filter Status** | Dashboard filter buttons | Apply placed filter | Filtered table |
| **Add Company** | /add-company form | Validate → Save to DB | /companies |
| **View Company** | Companies list click | Fetch company details | /company/:id |
| **Upload File** | Student form file input | Validate → Multer save → Get path | File saved in /uploads |
| **Logout** | Header logout button | Clear localStorage → Redirect | /login |

---

## 12. **TECHNOLOGY COMMUNICATION WORKFLOW**

```
┌─────────────┐
│   Browser   │ (React App)
│ (Frontend)  │
└──────┬──────┘
       │ HTTP/HTTPS
       │ (REST API calls)
       │
┌──────▼──────────────────────┐
│   Express.js Server         │ (Backend)
│ ├─ Routes                   │
│ ├─ Middleware (Auth, Error) │
│ ├─ Controllers              │
│ └─ Services                 │
└──────┬──────────────────────┘
       │ Database queries
       │ (Mongoose ODM)
       │
┌──────▼──────────────────────┐
│   MongoDB Database          │
│ ├─ Users Collection         │
│ ├─ Students Collection      │
│ ├─ Companies Collection     │
│ ├─ Notifications Collection │
│ └─ Other data              │
└─────────────────────────────┘
```

---

## 13. **QUICK REFERENCE: URL MAPPINGS**

### Frontend Routes
```
/login                      → Login page
/register                   → Registration page
/dashboard                  → Main dashboard (protected)
/add-student                → Create student (protected)
/edit-student/:id           → Edit student (protected)
/student/:id                → View student profile (protected)
/companies                  → View all companies (protected)
/add-company                → Create company (protected)
/company/:id                → View company profile (protected)
```

### Backend API Endpoints
```
POST   /api/auth/register       → Register user
POST   /api/auth/login          → Login user
GET    /api/students/all        → Get all students (with filters)
POST   /api/students            → Create student
GET    /api/students/:id        → Get student by ID
PUT    /api/students/:id        → Update student
DELETE /api/students/:id        → Delete student
GET    /api/students/stats      → Get analytics stats
GET    /api/companies/all       → Get all companies
POST   /api/companies           → Create company
GET    /api/companies/:id       → Get company by ID
PUT    /api/companies/:id       → Update company
DELETE /api/companies/:id       → Delete company
GET    /api/notifications       → Get notifications
POST   /api/notifications       → Create notification
PATCH  /api/notifications/:id/read → Mark as read
DELETE /api/notifications/:id   → Delete notification
```

---

## 14. **STATUS CODES & ERROR RESPONSES**

```
200 OK                  → Request successful, data returned
201 Created             → Resource created successfully
204 No Content          → Successful deletion

400 Bad Request         → Invalid input data
401 Unauthorized        → JWT token missing or invalid
403 Forbidden           → Permission denied for this user
404 Not Found           → Resource doesn't exist
409 Conflict            → Duplicate email/company name
500 Server Error        → Unexpected server error

Error Response Format:
{
  "message": "User not found",
  "statusCode": 404,
  "error": {...}  // (only in dev mode)
}
```

---

This document provides a complete step-by-step understanding of all workflows in your Placement Analytics Dashboard!
