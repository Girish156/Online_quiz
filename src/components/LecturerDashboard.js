// src/components/LecturerDashboard.js
import React from 'react';
import { Link } from 'react-router-dom'; // ← THIS WAS MISSING

export default function LecturerDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Lecturer Dashboard</h1>
      <p className="text-xl text-gray-600 mb-12">
        Manage your quizzes and view student performance.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-2xl font-semibold text-gray-800">My Quizzes</h3>
          <p className="text-gray-600 mt-4">Create and manage your quiz content</p>
          <Link to="/lecturerdashboard/quizzes" className="mt-6 inline-block bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700 transition">
            Go to Quizzes
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-2xl font-semibold text-gray-800">View Results</h3>
          <p className="text-gray-600 mt-4">See how your students performed</p>
          <Link to="/lecturerdashboard/results" className="mt-6 inline-block bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700 transition">
            View Results
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-6xl mb-4">👥</div>
          <h3 className="text-2xl font-semibold text-gray-800">Students</h3>
          <p className="text-gray-600 mt-4">Overview of enrolled students</p>
          <button className="mt-6 bg-gray-400 text-white px-8 py-3 rounded-lg cursor-not-allowed">
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  );
}