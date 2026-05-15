import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { HiOutlineTrendingUp, HiOutlineTrendingDown, HiOutlineCurrencyRupee, HiOutlineCube, HiOutlineShoppingBag, HiOutlineUsers } from 'react-icons/hi';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/dashboard/stats');
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="p-12 text-center font-bold uppercase tracking-widest text-gray-400">Loading Stats...</div>;
  if (!stats) return <div className="p-12 text-center font-bold uppercase tracking-widest text-red-500">Failed to load dashboard data. Please check your connection.</div>;

  const statCards = [
    { name: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: HiOutlineCurrencyRupee, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Total Orders', value: stats.totalOrders, icon: HiOutlineShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Active Products', value: stats.totalProducts, icon: HiOutlineCube, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Registered Users', value: stats.totalUsers, icon: HiOutlineUsers, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-2">Dashboard</h1>
          <p className="text-gray-400 text-sm font-light">Welcome back, here's what's happening today.</p>
        </div>
      </div>

      {/* Stat Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.name} 
            className="bg-white p-8 border border-secondary shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} flex items-center justify-center rounded-none mb-6 text-2xl`}>
              <stat.icon />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">{stat.name}</p>
            <h3 className="text-3xl font-display font-bold tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-secondary shadow-sm overflow-hidden">
        <div className="p-6 border-b border-secondary flex justify-between items-center">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Recent Orders</h3>
          <Link to="/admin/orders" className="text-[10px] font-bold uppercase tracking-widest text-accent hover:text-accent-dark">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-secondary/30 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              <tr>
                <th className="px-6 py-4">Order #</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary">
              {stats.recentOrders.map((order) => (
                <tr key={order._id} className="hover:bg-secondary/10 transition-colors">
                  <td className="px-6 py-4 text-xs font-bold uppercase tracking-tighter">{order.orderNumber}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium">{order.user.name}</p>
                    <p className="text-[10px] text-gray-400">{order.user.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-primary text-white'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold">₹{order.totalAmount}</td>
                  <td className="px-6 py-4 text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
