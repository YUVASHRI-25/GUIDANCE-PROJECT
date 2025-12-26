# Career Guidance Dashboard

A comprehensive web application for guiding students through personalized career pathways. Built with React (Frontend) and Node.js/Express (Backend).

## 🎯 Features

### Frontend
- **Landing Page** - Clean hero section with call-to-action
- **Login Page** - Secure user authentication interface
- **Academic Year Selection** - Choose between 1st year or 2nd-4th year
- **Job Role Selection** - Select from 5 career paths (Developer, Data Analyst, Designer, Security Engineer, AI/ML Engineer)
- **Skill Level Selection** - Evaluate current skill level (Beginner, Intermediate, Advanced)
- **Personalized Roadmap** - Step-by-step career guidance with:
  - Fundamentals
  - Tools & Technologies
  - Projects
  - Internships & Certifications
  - Interview Preparation

### Backend
- User authentication (registration, login, logout)
- Student profile management
- Dynamic roadmap generation based on:
  - Academic year
  - Desired job role
  - Current skill level
- Roadmap saving and retrieval

## 📁 Project Structure

```
guidance/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── AcademicYear.jsx
│   │   │   ├── JobRole.jsx
│   │   │   ├── SkillLevel.jsx
│   │   │   └── Roadmap.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
└── backend/
    ├── routes/
    │   ├── auth.js
    │   ├── student.js
    │   └── roadmap.js
    ├── controllers/
    │   ├── authController.js
    │   ├── studentController.js
    │   └── roadmapController.js
    ├── middleware/
    │   └── auth.js
    ├── server.js
    ├── package.json
    └── .env.example
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

## 🎨 Design Features

- **Modern UI** - Clean, professional design with Tailwind CSS
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Interactive Cards** - Clickable cards with hover effects
- **Progress Indicators** - Visual progress tracking for roadmap steps
- **Accessibility** - Semantic HTML and keyboard navigation

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Student Profile
- `GET /api/student/profile` - Get student profile
- `PUT /api/student/profile` - Update student profile

### Roadmap
- `POST /api/roadmap/generate` - Generate personalized roadmap
- `GET /api/roadmap/:id` - Get saved roadmap
- `POST /api/roadmap/save` - Save roadmap

## 🔐 Authentication

The app uses JWT (JSON Web Tokens) for authentication. Tokens are sent in the Authorization header:

```
Authorization: Bearer <token>
```

## 📦 Available Roadmap Paths

### Job Roles
1. Software Developer
2. Data Analyst
3. UI/UX Designer
4. Cybersecurity Engineer
5. AI / ML Engineer

### Skill Levels
- Beginner: Just starting out
- Intermediate: Basic knowledge and hands-on practice
- Advanced: Strong fundamentals with real-world experience

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Axios
- Vite
- Lucide React (Icons)

### Backend
- Node.js
- Express.js
- CORS
- dotenv
- JWT
- bcryptjs
- Mongoose (MongoDB support - optional)

## 📝 Future Enhancements

- [ ] Database integration (MongoDB)
- [ ] User authentication with email verification
- [ ] Progress tracking and analytics
- [ ] PDF roadmap export
- [ ] Community discussions and mentor matching
- [ ] Real-time notifications
- [ ] Mobile app version
- [ ] AI-powered recommendations
- [ ] Integration with job platforms
- [ ] Course recommendations from platforms like Coursera, Udemy

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For questions or support, please create an issue in the repository.

---

**Demo Login Credentials:**
- Email: `student@example.com`
- Password: `password123`
