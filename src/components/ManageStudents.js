// src/components/ManageStudents.js
import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Check, Users } from 'lucide-react';

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    department: '',
    phone: ''
  });

  const API_BASE = 'http://localhost:5000/api';

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${API_BASE}/students`);
      const json = await res.json();
      if (json.success) setStudents(json.data);
    } catch (err) {
      alert('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId ? `${API_BASE}/update-student/${editingId}` : `${API_BASE}/create-student`;
    const method = editingId ? 'PUT' : 'POST';
    const body = editingId ? { full_name: formData.full_name, email: formData.email, department: formData.department, phone: formData.phone } : formData;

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
        setFormData({ email: '', password: '', full_name: '', department: '', phone: '' });
        fetchStudents();
      } else {
        alert(json.message);
      }
    } catch (err) {
      alert('Operation failed');
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setFormData({
      email: student.email || '',
      password: '',
      full_name: student.full_name || '',
      department: student.department || '',
      phone: student.phone || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student permanently?')) return;

    try {
      const res = await fetch(`${API_BASE}/delete-student/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) fetchStudents();
      else alert(json.message);
    } catch (err) {
      alert('Delete failed');
    }
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ email: '', password: '', full_name: '', department: '', phone: '' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl text-purple-600 font-semibold">Loading students...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold text-purple-900 flex items-center gap-4">
            <Users className="h-12 w-12 text-purple-600" />
            Manage Students
          </h1>
          <p className="text-gray-600 mt-2">Add, edit, or remove students from the system</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          <Plus className="h-6 w-6" />
          Add New Student
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
            <h2 className="text-3xl font-bold text-purple-900 mb-6">
              {editingId ? 'Edit Student' : 'Create New Student'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    required
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required={!editingId}
                    disabled={editingId}
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition disabled:bg-gray-100"
                  />
                </div>
                {!editingId && (
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Password *</label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Class/Department</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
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

      {/* Students Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {students.length === 0 ? (
          <div className="col-span-full bg-white p-16 rounded-3xl shadow-lg text-center">
            <div className="text-8xl mb-6 text-gray-300">👨‍🎓</div>
            <p className="text-2xl text-gray-600 font-medium">No students yet</p>
            <p className="text-gray-500 mt-4">Click "Add New Student" to register the first student!</p>
          </div>
        ) : (
          students.map((student) => (
            <div
              key={student.id}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="bg-purple-600 text-white rounded-full h-16 w-16 flex items-center justify-center text-3xl font-bold">
                  {student.full_name?.charAt(0).toUpperCase() || 'S'}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(student)}
                    className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
                  >
                    <Edit2 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(student.id)}
                    className="bg-red-600 text-white p-3 rounded-xl hover:bg-red-700 transition"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-purple-900 mb-4">{student.full_name || 'Unnamed Student'}</h3>
              <div className="space-y-3 text-gray-700">
                <p className="flex items-center gap-3">
                  <span className="font-medium">Email:</span> {student.email || 'No email'}
                </p>
                <p className="flex items-center gap-3">
                  <span className="font-medium">Class/Dept:</span> {student.department || 'Not specified'}
                </p>
                <p className="flex items-center gap-3">
                  <span className="font-medium">Phone:</span> {student.phone || 'Not provided'}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}