import { useState, useEffect } from 'react';
import api from '../services/api';
import RequestForm from '../components/RequestForm.jsx';
import RequestList from '../components/RequestList.jsx';

const Dashboard = ({ user }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/api/services');
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to UCSMS</h1>
        <p className="text-xl text-gray-600">Role: {user?.role.toUpperCase()}</p>
      </div>
      
      {user?.role !== 'admin' && (
        <RequestForm onSubmit={fetchRequests} />
      )}
      
      <RequestList 
        requests={requests} 
        role={user?.role} 
        onUpdate={fetchRequests} 
      />
    </div>
  );
};

export default Dashboard;

