// src/components/StudentQuizzes.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function StudentQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { user } = useAuth();
  const API_BASE = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const quizRes = await fetch(`${API_BASE}/quizzes`);
        const quizJson = await quizRes.json();

        if (!quizJson.success) {
          alert('Failed to load quizzes');
          setLoading(false);
          return;
        }

        let quizzesWithStatus = quizJson.data;

        if (user) {
          quizzesWithStatus = await Promise.all(
            quizJson.data.map(async (quiz) => {
              try {
                const checkRes = await fetch(`${API_BASE}/check-quiz-attempt/${user.id}/${quiz.id}`);
                const checkJson = await checkRes.json();
                return {
                  ...quiz,
                  attempted: checkJson.success ? checkJson.hasAttempted : false
                };
              } catch (err) {
                return { ...quiz, attempted: false };
              }
            })
          );
        }

        setQuizzes(quizzesWithStatus);
      } catch (err) {
        console.error('Error loading quizzes:', err);
        alert('Error loading quizzes');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, [user]);

  const handleStartQuiz = async (quizId, attempted) => {
    if (!user) {
      alert('Please log in to take a quiz');
      return;
    }

    if (attempted) {
      alert('You have already completed this quiz!');
      return;
    }

    navigate(`/studentdashboard/take-quiz/${quizId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-6"></div>
          <p className="text-2xl text-purple-700 font-semibold">Loading available quizzes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-purple-900 mb-4">
          Available Quizzes
        </h1>
        <p className="text-xl text-gray-600">
          Choose a quiz to test your knowledge. You can attempt each quiz only once.
        </p>
      </div>

      {/* Quiz Grid */}
      {quizzes.length === 0 ? (
        <div className="bg-white p-20 rounded-3xl shadow-2xl text-center">
          <div className="text-9xl mb-8 text-gray-300">🏆</div>
          <p className="text-3xl text-gray-600 font-medium mb-4">No quizzes available yet</p>
          <p className="text-xl text-gray-500">
            Check back later — your lecturer will add quizzes soon!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-3"
            >
              {/* Completed Badge */}
              {quiz.attempted && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg z-10">
                  ✓ Completed
                </div>
              )}

              {/* Card Content */}
              <div className="p-10">
                <div className="text-7xl mb-6 text-center text-purple-400">🏆</div>
                <h3 className="text-2xl font-bold text-purple-900 mb-4 text-center">
                  {quiz.title}
                </h3>
                <p className="text-gray-700 text-center mb-8 min-h-24">
                  {quiz.description || 'No description provided.'}
                </p>
                <p className="text-sm text-gray-500 text-center mb-10">
                  Created on: {new Date(quiz.created_at).toLocaleDateString()}
                </p>

                <button
                  onClick={() => handleStartQuiz(quiz.id, quiz.attempted)}
                  disabled={quiz.attempted}
                  className={`w-full py-5 rounded-2xl text-xl font-bold transition-all transform ${
                    quiz.attempted
                      ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 hover:scale-105 shadow-lg'
                  }`}
                >
                  {quiz.attempted ? 'Already Taken' : 'Start Quiz'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}