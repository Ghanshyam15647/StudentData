import { useEffect, useState } from 'react';
import axios from 'axios';
import { Edit, Trash2 } from 'lucide-react';

 function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setUsers(res.data);
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-600';
      case 'Suspended':
        return 'bg-red-100 text-red-600';
      case 'Inactive':
        return 'bg-yellow-100 text-yellow-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  if (loading) {
    return <p className="text-center">Loading users...</p>;
  }

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md">
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-gray-500 text-sm border-b">
            <th className="py-3">#</th>
            <th>Name</th>
            <th>DOB</th>
            <th>Email</th>
            <th>Password</th>
            <th>Status</th>
            <th className="text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user._id} className="border-b last:border-none text-sm">
              <td className="py-4">{index + 1}</td>
              <td className="flex items-center gap-3 py-4">
                <img
                  src={user.avatar || 'https://i.pravatar.cc/40'}
                  alt={user.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="font-medium text-gray-700">
                  {user.name}
                </span>
              </td>
              <td className="text-gray-500">{user.dob}</td>
              <td className="text-gray-600">{user.email}</td>
              <td className="text-gray-600">{user.password}</td>
              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor(
                    user.status
                  )}`}
                >
                  ● {user.status}
                </span>
              </td>
              <td className="text-center">
                <div className="flex justify-center gap-3">
                  <button className="text-blue-500 hover:text-blue-700">
                    <Edit size={16} />
                  </button>
                  <button className="text-red-500 hover:text-red-700">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Dashboard;
