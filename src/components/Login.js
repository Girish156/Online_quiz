// src/components/Login.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signIn, user } = useAuth();
  const navigate = useNavigate();

  // Change this to your actual admin email
  const ADMIN_EMAIL = 'admin@gmail.com';

  // Check if user is a lecturer
  const checkIfLecturer = async (userId) => {
    try {
      const res = await fetch('http://localhost:5000/api/lecturers');
      const json = await res.json();
      if (json.success) {
        return json.data.some((lec) => lec.id === userId);
      }
      return false;
    } catch (err) {
      console.error('Error checking lecturer:', err);
      return false;
    }
  };

  // Check if user is a student
  const checkIfStudent = async (userId) => {
    try {
      const res = await fetch('http://localhost:5000/api/students');
      const json = await res.json();
      if (json.success) {
        return json.data.some((stu) => stu.id === userId);
      }
      return false;
    } catch (err) {
      console.error('Error checking student:', err);
      return false;
    }
  };

  // Redirect based on user type after login
  useEffect(() => {
    if (user) {
      const handleRedirect = async () => {
        if (user.email === ADMIN_EMAIL) {
          navigate('/admindashboard', { replace: true });
        } else {
          const isLecturer = await checkIfLecturer(user.id);
          if (isLecturer) {
            navigate('/lecturerdashboard', { replace: true });
          } else {
            const isStudent = await checkIfStudent(user.id);
            if (isStudent) {
              navigate('/studentdashboard', { replace: true });
            } else {
              navigate('/', { replace: true }); // fallback to home
            }
          }
        }
      };

      handleRedirect();
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error } = await signIn(email, password);
      if (error) {
        setError(error.message || 'Invalid email or password');
      }
      // Redirect is handled by useEffect when user becomes available
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center py-20">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Login to QuizMaster</h2>
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}