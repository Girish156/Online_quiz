// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import { AuthProvider } from './contexts/AuthContext';

// Public components
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';

// Admin
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './components/AdminDashboard';
import ManageLecturers from './components/ManageLecturers';
import ManageStudents from './components/ManageStudents';
import ManageQuizzes from './components/ManageQuizzes'; // ← THIS WAS MISSING
import AdminResults from './components/AdminResults';
// Lecturer
import LecturerLayout from './components/LecturerLayout';
import LecturerDashboard from './components/LecturerDashboard';
import LecturerManageQuizzes from './components/LecturerManageQuizzes';
import LecturerViewResults from './components/LecturerViewResults';
import LecturerResults from './components/LecturerResults';

// Student
import StudentLayout from './components/StudentLayout';
import StudentDashboard from './components/StudentDashboard';
import StudentQuizzes from './components/StudentQuizzes';
import StudentResults from './components/StudentResults';
import TakeQuiz from './components/TakeQuiz';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* Public pages */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
                  <Home />
                </div>
              </>
            }
          />
          <Route
            path="/home"
            element={
              <>
                <Navbar />
                <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
                  <Home />
                </div>
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <Navbar />
                <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
                  <About />
                </div>
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Navbar />
                <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
                  <Contact />
                </div>
              </>
            }
          />

          {/* Admin Dashboard */}
          <Route path="/admindashboard" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="manage-lecturers" element={<ManageLecturers />} />
            <Route path="manage-students" element={<ManageStudents />} />
            <Route path="quizzes" element={<ManageQuizzes />} />
            <Route path="results" element={<AdminResults />} />
          </Route>

          {/* Lecturer Dashboard */}
          <Route path="/lecturerdashboard" element={<LecturerLayout />}>
            <Route index element={<LecturerDashboard />} />
            <Route path="quizzes" element={<LecturerManageQuizzes />} />
            <Route path="results" element={<LecturerViewResults />} />
            <Route path="lecturer-results" element={<LecturerResults />} />
          </Route>

          {/* Student Dashboard */}
          <Route path="/studentdashboard" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="quizzes" element={<StudentQuizzes />} />
            <Route path="results" element={<StudentResults />} />
            <Route path="take-quiz/:quizId" element={<TakeQuiz />} />
          </Route>

          {/* 404 */}
          <Route
            path="*"
            element={
              <>
                <Navbar />
                <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16 flex items-center justify-center">
                  <h1 className="text-4xl font-bold text-gray-800">404 - Page Not Found</h1>
                </div>
              </>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;