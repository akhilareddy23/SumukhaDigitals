import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const AdminBanners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    link: '/',
    buttonText: 'Shop Now',
    order: 0,
    isActive: true,
  });
  const [image, setImage] = useState(null);
  const [mobileImage, setMobileImage] = useState(null);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const { data } = await api.get('/admin/banners/all');
      setBanners(data);
    } catch (error) {
      toast.error('Failed to fetch banners');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    
    // Only append simple fields
    data.append('title', formData.title);
    data.append('subtitle', formData.subtitle);
    data.append('link', formData.link);
    data.append('buttonText', formData.buttonText);
    data.append('order', formData.order);
    data.append('isActive', formData.isActive);

    // Only append images if they are new Files
    if (image instanceof File) data.append('image', image);
    if (mobileImage instanceof File) data.append('mobileImage', mobileImage);

    try {
      if (editingBanner) {
        await api.put(`/admin/banners/${editingBanner._id}`, data);
        toast.success('Banner updated');
      } else {
        await api.post('/admin/banners', data);
        toast.success('Banner created');
      }
      setIsModalOpen(false);
      fetchBanners();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this banner?')) return;
    try {
      await api.delete(`/admin/banners/${id}`);
      toast.success('Banner deleted');
      fetchBanners();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold uppercase tracking-tight">Hero Banners</h1>
        <button 
          onClick={() => { setEditingBanner(null); setIsModalOpen(true); }}
          className="btn-primary bg-accent"
        >
          Add Banner
        </button>
      </div>

      <div className="space-y-6">
        {banners.map((banner) => (
          <div key={banner._id} className="bg-white border border-secondary p-6 flex flex-col md:flex-row gap-8 group">
            <div className="w-full md:w-64 h-32 bg-secondary overflow-hidden">
              <img src={banner.image.url} className="w-full h-full object-cover" alt="" />
            </div>
            <div className="flex-grow">
              <div className="flex justify-between mb-2">
                <h3 className="text-lg font-bold uppercase tracking-tight">{banner.title}</h3>
                <div className="flex space-x-2">
                  <button onClick={() => { setEditingBanner(banner); setFormData({...banner}); setIsModalOpen(true); }} className="p-2 text-gray-400 hover:text-accent"><HiOutlinePencil /></button>
                  <button onClick={() => handleDelete(banner._id)} className="p-2 text-gray-400 hover:text-red-500"><HiOutlineTrash /></button>
                </div>
              </div>
              <p className="text-sm text-gray-400 font-light mb-4">{banner.subtitle}</p>
              <div className="flex items-center space-x-4">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order: {banner.order}</span>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 ${banner.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                  {banner.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white w-full max-w-2xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-display font-bold uppercase tracking-tight">{editingBanner ? 'Edit' : 'Add'} Banner</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-2xl"><HiOutlineX /></button>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Title</label>
                <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subtitle</label>
                <textarea value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Button Text</label>
                <input type="text" value={formData.buttonText} onChange={e => setFormData({...formData, buttonText: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Link URL</label>
                <input type="text" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Desktop Banner {!editingBanner && <span className="text-red-500">*</span>}</label>
                <input 
                  type="file" 
                  required={!editingBanner}
                  onChange={e => setImage(e.target.files[0])} 
                  className="text-xs" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Mobile Banner (Optional)</label>
                <input type="file" onChange={e => setMobileImage(e.target.files[0])} className="text-xs" />
              </div>
              <div className="md:col-span-2 pt-6 flex justify-end space-x-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-xs font-bold uppercase tracking-widest">Cancel</button>
                <button type="submit" className="btn-primary bg-accent px-12">Save Banner</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminBanners;
