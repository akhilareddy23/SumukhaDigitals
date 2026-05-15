import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX, HiOutlineTag } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const AdminOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    code: '',
    discountType: 'percentage',
    discountValue: '',
    minOrderAmount: 0,
    maxDiscount: 0,
    validFrom: new Date().toISOString().split('T')[0],
    validTill: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isActive: true,
  });

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const { data } = await api.get('/admin/offers/all');
      setOffers(data);
    } catch (error) {
      toast.error('Failed to fetch offers');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingOffer) {
        await api.put(`/admin/offers/${editingOffer._id}`, formData);
        toast.success('Offer updated');
      } else {
        await api.post('/admin/offers', formData);
        toast.success('Offer created');
      }
      setIsModalOpen(false);
      fetchOffers();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold uppercase tracking-tight">Coupons & Offers</h1>
        <button 
          onClick={() => { setEditingOffer(null); setIsModalOpen(true); }}
          className="btn-primary bg-accent"
        >
          Add Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {offers.map((offer) => (
          <div key={offer._id} className="bg-white border-2 border-dashed border-secondary p-8 relative group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-accent/10 text-accent flex items-center justify-center text-2xl">
                <HiOutlineTag />
              </div>
              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => { setEditingOffer(offer); setFormData({...offer}); setIsModalOpen(true); }} className="text-gray-400 hover:text-accent"><HiOutlinePencil /></button>
                <button className="text-gray-400 hover:text-red-500"><HiOutlineTrash /></button>
              </div>
            </div>
            
            <h3 className="text-xl font-bold uppercase tracking-tight mb-2">{offer.title}</h3>
            <div className="inline-block bg-primary text-white px-4 py-2 text-sm font-bold tracking-widest mb-6">
              {offer.code}
            </div>
            
            <div className="space-y-2 text-xs text-gray-500 uppercase tracking-widest">
              <p>Discount: <span className="text-primary font-bold">{offer.discountValue}{offer.discountType === 'percentage' ? '%' : ' INR'}</span></p>
              <p>Valid Until: <span className="text-primary font-bold">{new Date(offer.validTill).toLocaleDateString()}</span></p>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white w-full max-w-md p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-display font-bold uppercase tracking-tight">{editingOffer ? 'Edit' : 'Add'} Coupon</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-2xl"><HiOutlineX /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Title</label>
                <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Coupon Code</label>
                <input type="text" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm font-bold tracking-widest focus:ring-1 focus:ring-accent" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Type</label>
                  <select value={formData.discountType} onChange={e => setFormData({...formData, discountType: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent">
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Value</label>
                  <input type="number" value={formData.discountValue} onChange={e => setFormData({...formData, discountValue: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Valid From</label>
                  <input type="date" value={formData.validFrom ? formData.validFrom.split('T')[0] : ''} onChange={e => setFormData({...formData, validFrom: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Valid Till</label>
                  <input type="date" value={formData.validTill ? formData.validTill.split('T')[0] : ''} onChange={e => setFormData({...formData, validTill: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
                </div>
              </div>
              <button type="submit" className="w-full btn-primary py-4 bg-accent">Save Coupon</button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminOffers;
