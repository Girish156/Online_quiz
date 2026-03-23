// src/components/StudentResults.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function StudentResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const API_BASE = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchResults = async () => {
      if (!user) return;

      try {
        const res = await fetch(`${API_BASE}/student-results/${user.id}`);
        const json = await res.json();
        if (json.success) {
          setResults(json.data);
        }
      } catch (err) {
        alert('Failed to load your results');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-6"></div>
          <p className="text-2xl text-purple-700 font-semibold">Loading your results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-purple-900 mb-4">
          My Results
        </h1>
        <p className="text-xl text-gray-600">
          Track your performance across all completed quizzes
        </p>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="bg-white p-20 rounded-3xl shadow-2xl text-center">
          <div className="text-9xl mb-8 text-gray-300">📊</div>
          <p className="text-3xl text-gray-600 font-medium mb-4">No results yet</p>
          <p className="text-xl text-gray-500">
            Complete a quiz to see your score and performance here!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {results.map((result) => {
            const percentage = result.percentage || Math.round((result.score / result.total_questions) * 100);
            const isExcellent = percentage >= 80;
            const isGood = percentage >= 60;
            const isFair = percentage >= 40;

            return (
              <div
                key={result.id}
                className={`relative bg-gradient-to-br ${
                  isExcellent
                    ? 'from-emerald-50 to-teal-50'
                    : isGood
                    ? 'from-blue-50 to-cyan-50'
                    : isFair
                    ? 'from-yellow-50 to-orange-50'
                    : 'from-red-50 to-pink-50'
                } rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-3`}
              >
                {/* Performance Badge */}
                <div className={`absolute top-4 right-4 px-5 py-2 rounded-full text-white font-bold text-sm shadow-lg ${
                  isExcellent ? 'bg-emerald-600' :
                  isGood ? 'bg-blue-600' :
                  isFair ? 'bg-yellow-600' :
                  'bg-red-600'
                }`}>
                  {isExcellent ? 'Excellent!' : isGood ? 'Good!' : isFair ? 'Fair' : 'Needs Work'}
                </div>

                <div className="text-center mb-8">
                  <div className="text-7xl mb-4">
                    {isExcellent ? '🎉' : isGood ? '🏆' : isFair ? '👍' : '💪'}
                  </div>
                  <h3 className="text-2xl font-bold text-purple-900 mb-2">
                    {result.quizzes?.title || 'Unknown Quiz'}
                  </h3>
                  <p className="text-gray-600">
                    {result.quizzes?.description || 'No description'}
                  </p>
                </div>

                <div className="text-center mb-6">
                  <p className="text-6xl font-bold text-purple-700">
                    {percentage}%
                  </p>
                  <p className="text-2xl text-gray-700 font-medium">
                    {result.score} / {result.total_questions}
                  </p>
                </div>

                <p className="text-center text-sm text-gray-500">
                  Completed on: {new Date(result.completed_at).toLocaleDateString()}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}