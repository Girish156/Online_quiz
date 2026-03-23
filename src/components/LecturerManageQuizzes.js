// src/components/LecturerManageQuizzes.js
import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Check, Upload, Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LecturerManageQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadQuizId, setUploadQuizId] = useState(null);

  const { user } = useAuth();
  const API_BASE = 'http://localhost:5000/api';

  const fetchQuizzes = async () => {
    if (!user) {
      setQuizzes([]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/quizzes`);
      const json = await res.json();
      if (json.success) {
        // Only show quizzes created by this lecturer
        const myQuizzes = json.data.filter(q => q.created_by === user.id);
        setQuizzes(myQuizzes);
      } else {
        alert(json.message || 'Failed to load quizzes');
      }
    } catch (err) {
      console.error('Error loading quizzes:', err);
      alert('Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, [user]); // Re-fetch when user changes (after login)

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId ? `${API_BASE}/update-quiz/${editingId}` : `${API_BASE}/create-quiz`;
    const method = editingId ? 'PUT' : 'POST';
    const body = editingId ? formData : { ...formData, created_by: user.id };

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const json = await res.json();
      if (json.success) {
        alert(json.message);
        setShowForm(false);
        setEditingId(null);
        setFormData({ title: '', description: '' });
        fetchQuizzes();
      } else {
        alert(json.message);
      }
    } catch (err) {
      alert('Operation failed');
    }
  };

  const handleEdit = (quiz) => {
    setEditingId(quiz.id);
    setFormData({ title: quiz.title, description: quiz.description || '' });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this quiz and all its questions?')) return;
    try {
      const res = await fetch(`${API_BASE}/delete-quiz/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) fetchQuizzes();
      else alert(json.message);
    } catch (err) {
      alert('Delete failed');
    }
  };

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleUpload = async (quizId) => {
    if (!selectedFile) return alert('Select an Excel file');
    const formData = new FormData();
    formData.append('excelFile', selectedFile);

    try {
      const res = await fetch(`${API_BASE}/upload-quiz-questions/${quizId}`, {
        method: 'POST',
        body: formData
      });
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        setSelectedFile(null);
        setUploadQuizId(null);
      } else {
        alert(json.message);
      }
    } catch (err) {
      alert('Upload failed');
    }
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ title: '', description: '' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl text-indigo-600 font-semibold">Loading your quizzes...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold text-indigo-900 flex items-center gap-4">
            <Trophy className="h-12 w-12 text-yellow-500" />
            My Quizzes
          </h1>
          <p className="text-gray-600 mt-2">Create and manage quiz content for your students</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          <Plus className="h-6 w-6" />
          Add New Quiz
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
            <h2 className="text-3xl font-bold text-indigo-900 mb-6">
              {editingId ? 'Edit Quiz' : 'Create New Quiz'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition"
                  rows="5"
                />
              </div>
              <div className="flex gap-4 justify-end">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                >
                  <Check className="h-6 w-6" />
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={cancelForm}
                  className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                >
                  <X className="h-6 w-6" />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quizzes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {quizzes.length === 0 ? (
          <div className="col-span-full bg-white p-16 rounded-3xl shadow-lg text-center">
            <div className="text-8xl mb-6 text-gray-300">🏆</div>
            <p className="text-2xl text-gray-600 font-medium">No quizzes yet</p>
            <p className="text-gray-500 mt-4">Click "Add New Quiz" to create your first quiz!</p>
          </div>
        ) : (
          quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-2 relative"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="text-6xl">🏆</div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(quiz)}
                    className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
                  >
                    <Edit2 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(quiz.id)}
                    className="bg-red-600 text-white p-3 rounded-xl hover:bg-red-700 transition"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setUploadQuizId(quiz.id)}
                    className="bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition"
                  >
                    <Upload className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-indigo-900 mb-4">{quiz.title}</h3>
              <p className="text-gray-700 mb-6 min-h-20">
                {quiz.description || 'No description provided.'}
              </p>
              <p className="text-sm text-gray-500">
                Created on: {new Date(quiz.created_at).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Upload Modal */}
      {uploadQuizId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
            <h2 className="text-3xl font-bold text-indigo-900 mb-6">Upload Questions</h2>
            <p className="text-gray-600 mb-6">
              Upload an Excel file with columns: question_text, options (comma-separated), correct_answer, question_type (optional)
            </p>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="w-full mb-6 p-4 border-2 border-dashed border-indigo-300 rounded-xl bg-indigo-50"
            />
            <div className="flex gap-4 justify-end">
              <button
                onClick={() => handleUpload(uploadQuizId)}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <Upload className="h-6 w-6" />
                Upload Questions
              </button>
              <button
                onClick={() => {
                  setUploadQuizId(null);
                  setSelectedFile(null);
                }}
                className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <X className="h-6 w-6" />
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}