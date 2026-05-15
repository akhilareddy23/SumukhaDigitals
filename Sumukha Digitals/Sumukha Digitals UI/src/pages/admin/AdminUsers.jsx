import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { HiOutlineTrash, HiOutlineSearch, HiOutlineShieldCheck } from 'react-icons/hi';
import { toast } from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users/all');
      setUsers(data);
    } catch (error) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      await api.put(`/admin/users/${id}`, { isActive: !currentStatus });
      toast.success('User status updated');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };



  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-2">Users</h1>
        <p className="text-gray-400 text-sm font-light">Manage customer accounts and administrative access.</p>
      </div>

      <div className="flex bg-white p-4 border border-secondary shadow-sm">
        <div className="relative flex-grow max-w-md">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/30 border-none pl-12 pr-4 py-3 text-sm focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <div className="bg-white border border-secondary shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-secondary/30 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Joined</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary text-sm">
            {filteredUsers.map((user) => (
              <tr key={user._id} className="hover:bg-secondary/5 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold uppercase tracking-tight">{user.name}</p>
                  <p className="text-[10px] text-gray-400 lowercase">{user.email}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 ${user.role === 'admin' ? 'bg-primary text-white' : 'bg-secondary text-gray-500'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => toggleStatus(user._id, user.isActive)}
                    className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                  >
                    {user.isActive ? 'Active' : 'Banned'}
                  </button>
                </td>
                <td className="px-6 py-4 text-xs text-gray-400">{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-right">
                  {user.role !== 'admin' && (
                    <button className="text-gray-400 hover:text-red-500 transition-colors"><HiOutlineTrash size={18} /></button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
