import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { HiOutlineEye, HiOutlineSearch, HiOutlineFilter } from 'react-icons/hi';
import { toast } from 'react-hot-toast';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get(`/orders/admin/all?status=${statusFilter}`);
      setOrders(data.orders);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success('Order status updated');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-2">Orders</h1>
        <p className="text-gray-400 text-sm font-light">Track and manage customer orders.</p>
      </div>

      <div className="flex bg-white p-4 border border-secondary shadow-sm justify-between">
        <div className="flex items-center space-x-4">
          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Filter By Status:</label>
          <select 
            value={statusFilter} 
            onChange={e => setStatusFilter(e.target.value)}
            className="text-xs font-bold uppercase tracking-widest bg-transparent border-none focus:ring-0 cursor-pointer"
          >
            <option value="">All Orders</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="bg-white border border-secondary shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-secondary/30 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            <tr>
              <th className="px-6 py-4">Order #</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary text-sm">
            {orders.map((order) => (
              <tr key={order._id} className="hover:bg-secondary/5 transition-colors">
                <td className="px-6 py-4 font-bold uppercase tracking-tighter">{order.orderNumber}</td>
                <td className="px-6 py-4">
                  <p className="font-medium">{order.user.name}</p>
                  <p className="text-[10px] text-gray-400">{order.user.email}</p>
                </td>
                <td className="px-6 py-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 font-bold">₹{order.totalAmount}</td>
                <td className="px-6 py-4">
                  <select 
                    value={order.status}
                    onChange={e => updateStatus(order._id, e.target.value)}
                    className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 border-none focus:ring-0 cursor-pointer ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-primary text-white'
                    }`}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-accent transition-colors"><HiOutlineEye size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <div className="p-20 text-center text-gray-400">No orders found.</div>}
      </div>
    </div>
  );
};

export default AdminOrders;
