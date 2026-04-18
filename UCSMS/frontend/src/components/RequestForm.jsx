import { useState, useEffect } from 'react';
import api from '../services/api';

const RequestForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({ title: '', description: '', category: '' });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      // For demo, hardcode categories since no category endpoint yet
      setCategories([
        { _id: '1', name: 'Complaint' },
        { _id: '2', name: 'License Renewal' },
        { _id: '3', name: 'Payment Receipt' },
        { _id: '4', name: 'Grievance' }
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/services', formData);
      setFormData({ title: '', description: '', category: '' });
      onSubmit();
    } catch (err) {
      alert('Error creating request');
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">New Service Request</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Description"
          rows="4"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
        <select
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default RequestForm;

