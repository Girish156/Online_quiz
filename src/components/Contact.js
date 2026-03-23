// src/components/Contact.js
import React from 'react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-gray-900 text-center mb-12">Contact Us</h1>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Name</label>
              <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Message</label>
              <textarea rows="6" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600" placeholder="Your message..."></textarea>
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
          <div className="mt-12 text-center text-gray-600">
            <p>Email: info@quizmaster.com</p>
            <p>Phone: +1 (555) 123-4567</p>
            <p className="mt-4">We're available 24/7 to help you!</p>
          </div>
        </div>
      </div>
    </div>
  );
}