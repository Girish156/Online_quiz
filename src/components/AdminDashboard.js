// src/components/AdminDashboard.js
import React from 'react';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-5xl mb-4">📊</div>
          <h3 className="text-2xl font-semibold text-gray-800">Analytics</h3>
          <p className="text-gray-600 mt-3">View quiz performance and user stats</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-5xl mb-4">👥</div>
          <h3 className="text-2xl font-semibold text-gray-800">Users</h3>
          <p className="text-gray-600 mt-3">Manage all registered users</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-5xl mb-4">🏆</div>
          <h3 className="text-2xl font-semibold text-gray-800">Quizzes</h3>
          <p className="text-gray-600 mt-3">Create, edit, and publish quizzes</p>
        </div>
      </div>
    </div>
  );
}