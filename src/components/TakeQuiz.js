// src/components/TakeQuiz.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function TakeQuiz() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const API_BASE = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchQuizAndQuestions = async () => {
      try {
        // Fetch all quizzes to get title/description
        const quizRes = await fetch(`${API_BASE}/quizzes`);
        const quizJson = await quizRes.json();
        if (quizJson.success) {
          const currentQuiz = quizJson.data.find(q => q.id === quizId);
          setQuiz(currentQuiz);
        }

        // Fetch questions for this quiz
        const questionsRes = await fetch(`${API_BASE}/questions?quiz_id=${quizId}`);
        const questionsJson = await questionsRes.json();
        if (questionsJson.success) {
          setQuestions(questionsJson.data);
        } else {
          alert('No questions found for this quiz');
        }
      } catch (err) {
        console.error('Error loading quiz:', err);
        alert('Failed to load quiz');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizAndQuestions();
  }, [quizId]);

  const handleNext = async () => {
    // Save current answer
    const updatedAnswers = {
      ...answers,
      [questions[currentQuestionIndex].id]: selectedAnswer
    };
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
    } else {
      // Calculate score
      let correct = 0;
      questions.forEach(q => {
        if (updatedAnswers[q.id] === q.correct_answer) {
          correct++;
        }
      });

      setScore(correct);

      // Save result to database
      try {
        await fetch(`${API_BASE}/save-result`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            student_id: user.id,
            quiz_id: quizId,
            score: correct,
            total_questions: questions.length
          })
        });
      } catch (err) {
        console.error('Failed to save result:', err);
        // Still show result even if save fails
      }

      setShowResult(true);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-4"></div>
          <p className="text-2xl text-gray-700">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (!quiz || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-gray-600">No questions available for this quiz.</p>
          <button
            onClick={() => navigate('/studentdashboard/quizzes')}
            className="mt-6 bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-700 transition"
          >
            Back to Quizzes
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl w-full text-center">
          <div className="text-8xl mb-8">
            {percentage === 100 ? '🎉' : percentage >= 70 ? '🏆' : percentage >= 50 ? '👍' : '💪'}
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Quiz Complete!</h1>
          <p className="text-2xl text-gray-700 mb-4">
            Your Score: <span className="text-purple-600 font-bold">{score} / {questions.length}</span>
          </p>
          <p className="text-3xl font-bold text-purple-600 mb-8">{percentage}%</p>
          <p className="text-xl text-gray-600 mb-10">
            {percentage === 100 ? 'Perfect! Outstanding performance!' :
             percentage >= 70 ? 'Excellent work!' :
             percentage >= 50 ? 'Good effort!' : 'Keep practicing!'}
          </p>
          <button
            onClick={() => navigate('/studentdashboard/quizzes')}
            className="bg-purple-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-purple-700 transition"
          >
            Back to Quizzes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center py-10">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-4xl w-full">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{quiz.title}</h1>
          <p className="text-gray-600 mb-6">{quiz.description || 'No description'}</p>
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-purple-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <div className="w-64 bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="bg-purple-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            {currentQuestion.question_text}
          </h2>

          <div className="space-y-4">
            {JSON.parse(currentQuestion.options || '[]').map((option, idx) => (
              <label
                key={idx}
                className={`flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all
                  ${selectedAnswer === option 
                    ? 'border-purple-600 bg-purple-50' 
                    : 'border-gray-300 hover:border-purple-400'}`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={selectedAnswer === option}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  className="mr-4 h-6 w-6 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-lg font-medium">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            disabled={!selectedAnswer}
            className="bg-purple-600 text-white px-10 py-4 rounded-full text-xl font-semibold hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
}