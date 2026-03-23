// src/components/About.js
import React from 'react';
import { Brain } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <Brain className="h-16 w-16 text-indigo-600 mx-auto mb-8" />
        <h1 className="text-5xl font-bold text-gray-900 mb-6">About QuizMaster</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          QuizMaster is a modern, interactive quiz platform designed to make learning fun and effective.
          We believe that testing knowledge through engaging quizzes is one of the best ways to retain information
          and improve skills across any subject.
        </p>
        <p className="text-lg text-gray-600 mt-6">
          With thousands of quizzes, real-time feedback, leaderboards, and adaptive difficulty,
          we're here to help learners of all levels elevate their knowledge.
        </p>
        <p className="text-lg text-gray-600 mt-6 font-semibold text-indigo-600">
          Join us and start mastering new topics today!
        </p>
      </div>
    </div>
  );
}