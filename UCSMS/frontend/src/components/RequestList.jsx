const RequestList = ({ requests, role, onUpdate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/api/services/${id}`, { status });
      onUpdate();
    } catch (err) {
      alert('Error updating status');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <h3 className="text-xl font-bold p-6 border-b bg-gray-50">Service Requests ({requests.length})</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-4 text-left font-semibold">Title</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Category</th>
              <th className="p-4 text-left font-semibold">Date</th>
              {role === 'admin' && <th className="p-4 text-left font-semibold">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req._id} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium">{req.title}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(req.status)}`}>
                    {req.status.toUpperCase()}
                  </span>
                </td>
                <td className="p-4">{req.category?.name || 'N/A'}</td>
                <td className="p-4 text-gray-500">{new Date(req.createdAt).toLocaleDateString()}</td>
                {role === 'admin' || role === 'staff' ? (
                  <td className="p-4">
                    <select
                      value={req.status}
                      onChange={(e) => handleStatusChange(req._id, e.target.value)}
                      className="border px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                ) : (
                  <td className="p-4"></td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RequestList;

