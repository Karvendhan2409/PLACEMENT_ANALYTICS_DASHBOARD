# Placement Analytics Dashboard - Comprehensive Project Prompt

## Project Overview
**Application Name:** Placement Analytics Dashboard  
**Type:** Full-Stack Web Application (React + Node.js + MongoDB)  
**Purpose:** Track and manage student placements, company information, placement statistics, and analytics for an educational institution.

---

## 🎨 UI Color Palette

### Primary Color Scheme (Enhanced Theme - ACTIVE)
- **Primary Main:** `#667eea` (Indigo/Purple-Blue)
  - Light: `#8b9eed` (Lighter Indigo)
  - Dark: `#5568d3` (Darker Indigo)

- **Secondary Main:** `#764ba2` (Purple)
  - Light: `#9667c4` (Lighter Purple)
  - Dark: `#5d3a87` (Darker Purple)

### Status & Semantic Colors
- **Success:** `#10b981` (Green) | Light: `#34d399` | Dark: `#059669`
- **Warning:** `#f59e0b` (Amber/Orange) | Light: `#fbbf24` | Dark: `#d97706`
- **Error:** `#ef4444` (Red) | Light: `#f87171` | Dark: `#dc2626`
- **Info:** `#3b82f6` (Blue) | Light: `#60a5fa` | Dark: `#1d4ed8`

### Neutral & Background Colors
- **Background Default:** `#f8f9fa` (Very Light Gray)
- **Background Paper:** `#ffffff` (White)
- **Text - Headings:** `#1f2937` (Dark Gray)
- **Text - Secondary Headings:** `#374151` (Medium-Dark Gray)
- **Text - Body:** `#6b7280` (Medium Gray)
- **Text - Secondary Body:** `#9ca3af` (Light Gray)

### Special Styling
- **AppBar Gradient:** Linear gradient from `#667eea` (0%) to `#764ba2` (100%)
- **Card Border Radius:** 12px
- **Button Border Radius:** 8px

---

## 📱 Frontend Components & Functions

### 1. **Authentication Components**

#### Login Component (`Login.js`)
- **Function:** User login with email and password authentication
- **Features:**
  - Email validation
  - Password field with visibility toggle
  - JWT token generation and storage
  - Error handling for invalid credentials
  - Redirect to dashboard on successful login
  - "Register" link for new users

#### Register Component (`Register.js`)
- **Function:** New user registration
- **Features:**
  - Form validation (name, email, password, confirm password)
  - Password strength validation (minimum 6 characters)
  - Password match verification
  - Duplicate email detection
  - Bcrypt password hashing on backend
  - Automatic redirect to login after successful registration

---

### 2. **Dashboard & Navigation Components**

#### Header Component (`Header.js`)
- **Function:** Main navigation and user menu
- **Features:**
  - Logo and branding
  - Gradient background (uses primary gradient)
  - Navigation links (Dashboard, Students, Companies, Analytics)
  - User profile dropdown menu
  - Logout functionality
  - Role-based menu items visibility
  - Search integration

#### Dashboard Component (`Dashboard.js`)
- **Function:** Main hub displaying all students
- **Features:**
  - Student list with cards showing profile info, status, and salary
  - Filter by status (All, Placed, Unplaced, Pending)
  - Search functionality by student name/email
  - Salary range filter (Min LPA - Max LPA)
  - Pagination (loads 56 students initially)
  - Student action buttons (View, Edit, Delete)
  - Color-coded status badges
  - Responsive grid layout

#### DashboardLayout Component (`DashboardLayout.js`)
- **Function:** Layout wrapper combining Dashboard and Analytics
- **Features:**
  - Side-by-side view of student list and statistics
  - Responsive grid system
  - Unified styling across dashboard

---

### 3. **Student Management Components**

#### AddStudent Component (`AddStudent.js`)
- **Function:** Create new student records with file uploads
- **Features:**
  - Student form fields: Name, Email, Phone, Roll Number, CGPA, Placement Status
  - Salary fields (if placed): Package (LPA), Company Name, Designation, Location, Joining Date
  - Image upload with preview
  - Resume PDF upload
  - Interview experience PDF upload
  - Form validation
  - Loading states during submission
  - Success/error notifications
  - Multi-step file upload to backend
  - Automatic redirect on success

#### EditStudent Component (`EditStudent.js`)
- **Function:** Update existing student records
- **Features:**
  - Fetch student data from database
  - Pre-populated form fields
  - Image change with preview
  - Resume file replacement/management
  - Interview experience PDF update
  - Partial update capability
  - Delete option for files
  - Loading state while fetching data
  - Error handling with user feedback

#### StudentProfile Component (`StudentProfile.js`)
- **Function:** Display detailed student information
- **Features:**
  - Student photo/avatar display
  - Complete student details (name, email, phone, roll number, CGPA)
  - Placement status display with color coding
  - Salary information display
  - Company details for placed students
  - Resume download link
  - Interview experience PDF download link
  - Edit button for authorized users
  - Company link navigation
  - Professional card layout with shadow effects

---

### 4. **Company Management Components**

#### CompanyList Component (`CompanyList.js`)
- **Function:** Display all registered companies with quick access
- **Features:**
  - Grid view of company cards
  - Company logo display
  - Company name and details
  - Number of placed students counter
  - Search functionality by company name
  - Add new company button (admin only)
  - Edit company button (admin only)
  - Company profile navigation
  - Color-coded cards with hover effects
  - Responsive grid layout

#### AddCompany Component (`AddCompany.js`)
- **Function:** Create and edit company records with hiring data
- **Features:**
  - Company details form: Name, Website, Industry, Contact Person
  - Company logo upload with preview
  - Hiring records section (Date, Position, Salary, Skills Required)
  - Add/remove hiring records dynamically
  - Student selection for company hiring
  - Bulk student assignment
  - Remove students from hiring
  - Edit existing company data
  - Comprehensive form validation
  - Multi-part form submission

#### CompanyProfile Component (`CompanyProfile.js`)
- **Function:** Display detailed company information and associated students
- **Features:**
  - Company header with logo, name, and details
  - Company information display (Website, Industry, Contact)
  - Hiring records timeline
  - List of students placed in company
  - Student card display with photo
  - Interview experience upload for each student
  - File upload status indicators
  - Edit company button (admin only)
  - Delete company button (admin only)
  - Loading state handling
  - Error notifications

---

### 5. **Analytics & Reporting Components**

#### Analytics Component (`Analytics.js`)
- **Function:** Display key placement statistics and metrics
- **Features:**
  - StatCard component for metrics display
  - Total students count
  - Placed students count
  - Unplaced students count
  - Overall placement rate percentage
  - Average salary display
  - Highest salary display
  - Color-coded stat cards (green for success, blue for info)
  - Loading skeleton while fetching data
  - Real-time data from backend API

#### Charts Component (`Charts.js`)
- **Function:** Data visualization (planned/extensible)
- **Features:**
  - Placeholder for chart implementations
  - Ready for integration with charting libraries (Chart.js, Recharts, etc.)

---

### 6. **Search & Filter Components**

#### SearchFilter Component (`SearchFilter.js`)
- **Function:** Advanced filtering for student and company searches
- **Features:**
  - Text search functionality
  - Filter options UI
  - Status filtering
  - Salary range filtering
  - Search suggestions/autocomplete (if implemented)

---

## 🔌 Backend API Routes

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Authenticate user and issue JWT token

### Student Routes (`/api/students`)
- `GET /all` - Fetch all students with filtering options
- `GET /filter-options/all` - Get available filter options
- `GET /stats` - Fetch placement statistics
- `GET /:id` - Get student details by ID
- `POST /add` - Create new student
- `PUT /update/:id` - Update student information
- `DELETE /delete/:id` - Delete student record
- `POST /upload/resume/:id` - Upload student resume
- `POST /upload/interview-experience/:id` - Upload interview experience PDF

### Company Routes (`/api/companies`)
- `GET /all` - Fetch all companies
- `GET /:id` - Get company details by ID
- `POST /add` - Create new company with hiring records
- `PUT /update/:id` - Update company information
- `DELETE /delete/:id` - Delete company record
- `GET /stats/summary` - Get company statistics summary

### User Routes (`/api/users`)
- `GET /profile` - Fetch current user profile
- `PUT /profile` - Update user profile
- `PUT /preferences` - Update user preferences

### Notification Routes (`/api/notifications`)
- `GET /` - Fetch user notifications
- `GET /unread-count` - Get unread notification count
- `PUT /:id/read` - Mark notification as read
- `PUT /mark-all/read` - Mark all notifications as read
- `DELETE /:id` - Delete specific notification
- `DELETE /` - Clear all notifications

---

## 💾 Database Models

### User Model
- email, password (hashed), name, role, createdAt, updatedAt

### Student Model
- name, email, phone, rollNumber, CGPA, placementStatus
- salary (if placed), company, designation, location, joiningDate
- profileImage, resume, interviewExperience
- createdAt, updatedAt

### Company Model
- name, website, industry, contactPerson, logo
- hiringRecords (array with date, position, salary, skills)
- placedStudents (array of student references)
- createdAt, updatedAt

### Notification Model
- userId, message, type, read status, createdAt

---

## 🔐 Authentication & Security

### JWT Token Management
- Token expiration: 7 days
- Stored in localStorage as "authToken"
- Token verified for protected routes
- Automatic redirect to login if token expired or invalid

### Password Security
- Bcryptjs hashing with salt rounds
- Minimum 6 character requirement
- Password confirmation validation on registration

### Protected Routes
- Dashboard (/dashboard) - Requires authentication
- Add Student (/add-student) - Requires authentication
- Edit Student (/edit-student/:id) - Requires authentication
- Student Profile (/student/:id) - Requires authentication
- Company Profile (/company/:id) - Requires authentication

---

## 📊 Key Features Summary

1. **Student Management**
   - Add, edit, view, and delete student records
   - Upload resume and interview experience files
   - Track placement status and salary information
   - Filter and search students

2. **Company Management**
   - Register companies with hiring records
   - Track students placed in each company
   - Upload company logos
   - Manage hiring positions and requirements

3. **Analytics Dashboard**
   - Real-time placement statistics
   - Placement rate calculation
   - Average and highest salary tracking
   - Student and company count metrics

4. **User Authentication**
   - Secure registration and login
   - Role-based access control (Student/Admin/Placement Officer)
   - Session management with JWT

5. **File Management**
   - Resume storage and download
   - Interview experience PDFs
   - Company logo uploads
   - Static file serving via Express

6. **Responsive Design**
   - Mobile-friendly layout
   - Grid-based responsive components
   - Material-UI framework integration
   - Smooth animations and transitions

---

## 🛠️ Technology Stack

**Frontend:**
- React.js
- Material-UI (MUI) for components and styling
- React Router for navigation
- Axios/Fetch API for HTTP requests

**Backend:**
- Node.js with Express.js
- MongoDB for database
- JWT for authentication
- Bcryptjs for password hashing
- Multer for file uploads
- CORS for cross-origin requests

**Deployment:**
- Vercel (Frontend)
- Render/Heroku (Backend)
- MongoDB Atlas (Database)

---

## 📝 File Organization

```
/frontend
  /src
    /components (All UI components)
    /utils (API configuration)
    theme.js & enhancedTheme.js (Theme configuration)
    App.js (Main router)

/backend
  /routes (API endpoints)
  /models (Database schemas)
  /middleware (Auth and error handling)
  /services (Business logic)
  /config (Database connection)
  /uploads (File storage)
  server.js (Express server)
```

---

## 🎯 Design Principles

1. **Color Consistency:** Primary indigo/purple gradient for buttons, headers, and interactive elements
2. **Status Indication:** Green for success/placed, Red for errors/rejected, Amber for warnings/pending
3. **Typography:** Roboto font family with varied sizes for visual hierarchy
4. **Spacing:** 12px border radius for cards, 8px for buttons
5. **Shadows:** Subtle elevation shadows for depth (0-4px blur)
6. **Hover Effects:** Lift effect on cards and buttons for better UX

---

This prompt provides AI assistants with complete context about your Placement Analytics Dashboard project, including all components, functions, color schemes, routes, and technical details.
