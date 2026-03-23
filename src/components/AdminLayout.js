// src/components/AdminLayout.js
import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  Trophy, 
  BarChart3, 
  LogOut 
} from 'lucide-react';

export default function AdminLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const getUserName = () => {
    return user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Admin';
  };

  // Check if current path matches the link
  const isActive = (path) => {
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-72 bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-8 border-b border-indigo-200 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <h2 className="text-3xl font-bold flex items-center gap-4">
            <LayoutDashboard className="h-10 w-10" />
            Admin Panel
          </h2>
          <p className="text-indigo-100 mt-2">Welcome back, {getUserName()}!</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-6">
          <ul className="space-y-4">
            <li>
              <Link
                to="/admindashboard"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/admindashboard') && location.pathname === '/admindashboard'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white'
                }`}
              >
                <LayoutDashboard className="h-7 w-7" />
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                to="/admindashboard/manage-lecturers"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/admindashboard/manage-lecturers')
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white'
                }`}
              >
                <UserCheck className="h-7 w-7" />
                Manage Lecturers
              </Link>
            </li>

            <li>
              <Link
                to="/admindashboard/manage-students"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/admindashboard/manage-students')
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white'
                }`}
              >
                <Users className="h-7 w-7" />
                Manage Students
              </Link>
            </li>

            <li>
              <Link
                to="/admindashboard/quizzes"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/admindashboard/quizzes')
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white'
                }`}
              >
                <Trophy className="h-7 w-7" />
                Quizzes
              </Link>
            </li>

            <li>
              <Link
                to="/admindashboard/results"
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  isActive('/admindashboard/results')
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white'
                }`}
              >
                <BarChart3 className="h-7 w-7" />
                Results
              </Link>
            </li>
          </ul>
        </nav>

        {/* Footer - Logout */}
        <div className="p-6 border-t border-indigo-200">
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