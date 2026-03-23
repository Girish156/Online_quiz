// src/components/LecturerResults.js
import React, { useState, useEffect } from 'react';
import { BarChart3 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LecturerResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const API_BASE = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchResults = async () => {
      if (!user) return;

      try {
        const res = await fetch(`${API_BASE}/all-results`);
        const json = await res.json();

        if (json.success) {
          // Display all students results without filtering
          setResults(json.data);
        } else {
          alert(json.message || 'Failed to load results');
        }
      } catch (err) {
        alert('Error loading results');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl text-indigo-600 font-semibold">Loading results...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-indigo-900 flex items-center gap-4">
          <BarChart3 className="h-12 w-12 text-indigo-600" />
          My Quiz Results
        </h1>
        <p className="text-xl text-gray-600 mt-2">
          Performance of students on quizzes you created
        </p>
      </div>

      {results.length === 0 ? (
        <div className="bg-white p-20 rounded-3xl shadow-lg text-center">
          <div className="text-8xl mb-6 text-gray-300">📊</div>
          <p className="text-3xl text-gray-600 font-medium">No results yet</p>
          <p className="text-gray-500 mt-4 text-lg">
            Results will appear here when students complete your quizzes.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <tr>
                  <th className="px-8 py-6 text-left text-lg font-semibold">Student</th>
                  <th className="px-8 py-6 text-left text-lg font-semibold">Quiz</th>
                  <th className="px-8 py-6 text-center text-lg font-semibold">Score</th>
                  <th className="px-8 py-6 text-center text-lg font-semibold">Percentage</th>
                  <th className="px-8 py-6 text-left text-lg font-semibold">Completed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {results.map((result) => (
                  <tr key={result.id} className="hover:bg-indigo-50 transition">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="bg-indigo-600 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl">
                          {result.student_name?.charAt(0).toUpperCase() || 'S'}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {result.student_name || 'Unknown Student'}
                          </p>
                          <p className="text-sm text-gray-500">{result.student_email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-semibold text-indigo-900">{result.quiz_title}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <p className="text-2xl font-bold text-gray-800">
                        {result.score} / {result.total_questions}
                      </p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <p className={`text-3xl font-bold ${
                        result.percentage >= 70
                          ? 'text-green-600'
                          : result.percentage >= 50
                          ? 'text-yellow-600'
                          : 'text-red-600'
                      }`}>
                        {result.percentage}%
                      </p>
                    </td>
                    <td className="px-8 py-6 text-gray-600">
                      {new Date(result.completed_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}