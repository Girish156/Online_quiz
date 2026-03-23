// src/components/LecturerLayout.js
import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Trophy, 
  BarChart3, 
  LogOut 
} from 'lucide-react';

export default function LecturerLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const getUserName = () => user?.email?.split('@')[0] || 'Lecturer';

  // Check if current path matches the link
  const isActive = (path) => {
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 flex">
      {/* Lecturer Sidebar */}
      <aside className="w-72 bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-8 border-b border-teal-200 bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
          <h2 className="text-3xl font-bold flex items-center gap-4">
            <Trophy className="h-10 w-10" />
            Lecturer Panel
          </h2>
          <p className="text-teal-100 mt-2">Welcome back, {getUserName()}!</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-6">
          <ul className="space-y-4">
            <li>
              <Link
                to="/lecturerdashboard"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/lecturerdashboard') && location.pathname === '/lecturerdashboard'
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 hover:text-white'
                }`}
              >
                <LayoutDashboard className="h-7 w-7" />
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                to="/lecturerdashboard/quizzes"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/lecturerdashboard/quizzes')
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 hover:text-white'
                }`}
              >
                <Trophy className="h-7 w-7" />
                My Quizzes
              </Link>
            </li>

            <li>
              <Link
                to="/lecturerdashboard/results"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/lecturerdashboard/results')
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-teal-500 hover:to-cyan-500 hover:text-white'
                }`}
              >
                <BarChart3 className="h-7 w-7" />
                View Results
              </Link>
            </li>
          </ul>
        </nav>

        {/* Footer - Logout */}
        <div className="p-6 border-t border-teal-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-4 bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-5 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            <LogOut className="h-7 w-7" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}