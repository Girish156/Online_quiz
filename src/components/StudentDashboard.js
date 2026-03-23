// src/components/StudentDashboard.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Welcome to Your Quiz Portal!</h1>
      <p className="text-xl text-gray-600 mb-12">
        Test your knowledge, track progress, and compete with classmates.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-6xl mb-4">🧠</div>
          <h3 className="text-2xl font-semibold text-gray-800">Take a Quiz</h3>
          <p className="text-gray-600 mt-4">Start practicing with available quizzes</p>
          <Link to="/studentdashboard/quizzes" className="mt-6 inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition">
            Browse Quizzes
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-2xl font-semibold text-gray-800">My Results</h3>
          <p className="text-gray-600 mt-4">View your scores and performance history</p>
          <Link to="/studentdashboard/results" className="mt-6 inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition">
            View Results
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-2xl font-semibold text-gray-800">Leaderboard</h3>
          <p className="text-gray-600 mt-4">See how you rank against other students</p>
          <button className="mt-6 bg-gray-400 text-white px-8 py-3 rounded-lg cursor-not-allowed">
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  );
}