# Setup Guide - Career Guidance Dashboard

## Quick Start Instructions

### 1. Frontend Setup (React + Vite)

```powershell
# Navigate to frontend directory
cd e:\PYTHON\guidance\frontend

# Install dependencies
npm install

# Start development server
npm run dev
```
- Frontend will run on `http://localhost:3000`
- Features live reload and HMR (Hot Module Replacement)

### 2. Backend Setup (Node.js + Express)

```powershell
# Navigate to backend directory
cd e:\PYTHON\guidance\backend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# Start development server
npm run dev
```
- Backend API will run on `http://localhost:5000`
- Includes auto-reload with nodemon

## Project Features

### Frontend Pages
✅ Landing Page - Hero section with branding
✅ Login Page - Authentication interface
✅ Academic Year Selection - 1st year or 2nd-4th year
✅ Job Role Selection - 5 career paths
✅ Skill Level Selection - Beginner/Intermediate/Advanced
✅ Personalized Roadmap - 5-step career guidance

### Backend Endpoints (Ready to Connect)
✅ POST /api/auth/register - User registration
✅ POST /api/auth/login - User login
✅ POST /api/auth/logout - User logout
✅ GET /api/student/profile - Get student info
✅ PUT /api/student/profile - Update profile
✅ POST /api/roadmap/generate - Generate roadmap
✅ GET /api/roadmap/:id - Get saved roadmap
✅ POST /api/roadmap/save - Save roadmap

## File Structure

### Frontend (React Components)
- src/pages/Landing.jsx - Hero page with CTA
- src/pages/Login.jsx - Login form
- src/pages/AcademicYear.jsx - Year selection
- src/pages/JobRole.jsx - Job role selection (5 options)
- src/pages/SkillLevel.jsx - Skill level selection (3 levels)
- src/pages/Roadmap.jsx - Personalized roadmap display

### Backend (Express Routes & Controllers)
- routes/auth.js - Authentication routes
- routes/student.js - Student profile routes
- routes/roadmap.js - Roadmap generation routes
- controllers/authController.js - Auth logic
- controllers/studentController.js - Profile logic
- controllers/roadmapController.js - Roadmap generation logic
- middleware/auth.js - JWT verification

## Tech Stack

### Frontend
- React 18 + Vite (Fast build tool)
- React Router v6 (Navigation)
- Tailwind CSS (Styling)
- Lucide React (Icons)
- Axios (API calls)

### Backend
- Node.js + Express.js
- CORS (Cross-origin requests)
- JWT (Authentication - ready to implement)
- bcryptjs (Password hashing - ready to implement)
- dotenv (Environment variables)

## Color Scheme (Tailwind)
- Primary: Purple (#5B21B6)
- Secondary: Pink (#EC4899)
- Accent: Amber (#F59E0B)

## Next Steps for Production

1. **Database Integration**
   - Set up MongoDB or PostgreSQL
   - Create user and roadmap schemas
   - Update controllers with DB queries

2. **Authentication**
   - Implement JWT token generation
   - Add password hashing with bcryptjs
   - Add email verification

3. **Features**
   - PDF export for roadmap
   - Progress tracking dashboard
   - Email notifications
   - Social features (mentoring, discussions)

4. **Deployment**
   - Frontend: Vercel or Netlify
   - Backend: Heroku, Railway, or AWS
   - Database: MongoDB Atlas or AWS RDS

## Demo Credentials

Email: `student@example.com`
Password: `password123`

---

You're all set! Run both frontend and backend, and start exploring the Career Guidance Dashboard.
