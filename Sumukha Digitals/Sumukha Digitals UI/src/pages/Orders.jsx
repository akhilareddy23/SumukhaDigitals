import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api/axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/my');
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false); 
      }
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-10">Order History</h1>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => <div key={i} className="h-24 bg-secondary animate-pulse" />)}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-secondary">
          <p className="text-gray-400 mb-6">You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn-primary inline-block">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={order._id} 
              className="border border-secondary p-6 md:p-8 hover:shadow-md transition-all"
            >
              <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Order Number</p>
                  <p className="text-sm font-bold">{order.orderNumber}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Date Placed</p>
                  <p className="text-sm font-medium">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Total Amount</p>
                  <p className="text-sm font-bold">₹{order.totalAmount}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Status</p>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-primary text-white'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex -space-x-4 overflow-hidden">
                  {order.items.slice(0, 3).map((item, i) => (
                    <div key={i} className="inline-block h-12 w-12 rounded-none ring-2 ring-white bg-secondary">
                      <img src={item.image} alt="" className="h-full w-full object-cover" />
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div className="inline-block h-12 w-12 rounded-none ring-2 ring-white bg-gray-200 flex items-center justify-center text-[10px] font-bold">
                      +{order.items.length - 3}
                    </div>
                  )}
                </div>
                <Link to={`/account/orders/${order._id}`} className="text-xs font-bold uppercase tracking-widest text-accent hover:text-accent-dark transition-colors">
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
