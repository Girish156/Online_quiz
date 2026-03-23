// src/components/Home.js
import React from 'react';
import { Zap, Trophy, Target, BookOpen, Users, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Test Your Knowledge,
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Elevate Your Skills</span>
            </h1>
            <p className="text-xl text-gray-600">
              Join thousands of learners taking interactive quizzes across various subjects. Track your progress and compete with others!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition transform hover:scale-105 shadow-lg">
                Start Quiz Now
              </button>
              <button className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-50 transition">
                View Demo
              </button>
            </div>
            <div className="flex items-center space-x-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-indigo-600">50K+</div>
                <div className="text-gray-600">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">1000+</div>
                <div className="text-gray-600">Quiz Topics</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-600">4.8★</div>
                <div className="text-gray-600">User Rating</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition duration-300">
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-semibold">Question 5 of 10</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">75% Complete</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 w-3/4"></div>
                </div>
                <div className="space-y-3 pt-4">
                  <div className="bg-indigo-50 p-4 rounded-lg border-2 border-indigo-200 cursor-pointer hover:bg-indigo-100 transition">
                    Option A
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200 cursor-pointer hover:bg-gray-100 transition">
                    Option B
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200 cursor-pointer hover:bg-gray-100 transition">
                    Option C
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose QuizMaster?</h2>
            <p className="text-xl text-gray-600">Everything you need to master any subject</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl hover:shadow-xl transition bg-gradient-to-br from-indigo-50 to-white border border-indigo-100">
              <div className="bg-indigo-600 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <Zap className="text-white h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Instant Feedback</h3>
              <p className="text-gray-600">Get immediate results and explanations for each answer to learn faster.</p>
            </div>
            <div className="p-6 rounded-xl hover:shadow-xl transition bg-gradient-to-br from-purple-50 to-white border border-purple-100">
              <div className="bg-purple-600 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <Trophy className="text-white h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Leaderboards</h3>
              <p className="text-gray-600">Compete with learners worldwide and climb the rankings.</p>
            </div>
            <div className="p-6 rounded-xl hover:shadow-xl transition bg-gradient-to-br from-pink-50 to-white border border-pink-100">
              <div className="bg-pink-600 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <Target className="text-white h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Track Progress</h3>
              <p className="text-gray-600">Monitor your improvement with detailed analytics and insights.</p>
            </div>
            <div className="p-6 rounded-xl hover:shadow-xl transition bg-gradient-to-br from-blue-50 to-white border border-blue-100">
              <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="text-white h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Diverse Topics</h3>
              <p className="text-gray-600">Access thousands of quizzes across science, history, math, and more.</p>
            </div>
            <div className="p-6 rounded-xl hover:shadow-xl transition bg-gradient-to-br from-green-50 to-white border border-green-100">
              <div className="bg-green-600 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <Users className="text-white h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Community</h3>
              <p className="text-gray-600">Join study groups and challenge friends to friendly competitions.</p>
            </div>
            <div className="p-6 rounded-xl hover:shadow-xl transition bg-gradient-to-br from-yellow-50 to-white border border-yellow-100">
              <div className="bg-yellow-600 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <Brain className="text-white h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Adaptive Learning</h3>
              <p className="text-gray-600">AI-powered questions that adapt to your skill level.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Challenge Yourself?</h2>
          <p className="text-xl text-indigo-100 mb-8">Join our community and start your learning journey today!</p>
          <Link to="/login" className="bg-white text-indigo-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-lg inline-block">
            Login to Get Started
          </Link>
        </div>
      </section>

      {/* Footer (moved to separate component if you want, but kept simple here) */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-8 w-8 text-indigo-400" />
                <span className="text-xl font-bold text-white">QuizMaster</span>
              </div>
              <p className="text-sm">Empowering learners worldwide with engaging quizzes and interactive learning.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-indigo-400 transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-indigo-400 transition">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-indigo-400 transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-indigo-400 transition">Science</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition">Mathematics</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition">History</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition">Languages</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm">
                <li>Email: info@quizmaster.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Support: 24/7 Available</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2025 QuizMaster. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}