import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import AcademicYear from './pages/AcademicYear';
import JobRole from './pages/JobRole';
import SkillLevel from './pages/SkillLevel';
import Roadmap from './pages/Roadmap';
import './index.css';

function App() {
  const [studentData, setStudentData] = useState({
    email: '',
    academicYear: '',
    jobRole: '',
    skillLevel: ''
  });

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login setStudentData={setStudentData} />} />
        <Route path="/academic-year" element={<AcademicYear studentData={studentData} setStudentData={setStudentData} />} />
        <Route path="/job-role" element={<JobRole studentData={studentData} setStudentData={setStudentData} />} />
        <Route path="/skill-level" element={<SkillLevel studentData={studentData} setStudentData={setStudentData} />} />
        <Route path="/roadmap" element={<Roadmap studentData={studentData} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
