import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    order: 0,
    isActive: true,
  });
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories/admin/all');
      setCategories(data);
    } catch (error) {
      toast.error('Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cat) => {
    setEditingCategory(cat);
    setFormData({
      name: cat.name,
      description: cat.description || '',
      order: cat.order || 0,
      isActive: cat.isActive,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure? This may affect products in this category.')) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Category deleted');
      fetchCategories();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('order', formData.order);
    data.append('isActive', formData.isActive);

    if (image instanceof File) data.append('image', image);

    try {
      if (editingCategory) {
        await api.put(`/categories/${editingCategory._id}`, data);
        toast.success('Category updated');
      } else {
        await api.post('/categories', data);
        toast.success('Category created');
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold uppercase tracking-tight">Categories</h1>
        <button 
          onClick={() => { setEditingCategory(null); setFormData({name:'', description:'', order:0, isActive:true}); setIsModalOpen(true); }}
          className="btn-primary flex items-center space-x-2 bg-accent"
        >
          <HiOutlinePlus />
          <span>Add Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat._id} className="bg-white border border-secondary shadow-sm overflow-hidden group">
            <div className="h-40 bg-secondary relative">
              {cat.image?.url && <img src={cat.image.url} className="w-full h-full object-cover" alt="" />}
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(cat)} className="w-8 h-8 bg-white shadow-sm flex items-center justify-center text-primary hover:text-accent"><HiOutlinePencil /></button>
                <button onClick={() => handleDelete(cat._id)} className="w-8 h-8 bg-white shadow-sm flex items-center justify-center text-primary hover:text-red-500"><HiOutlineTrash /></button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold uppercase tracking-tight">{cat.name}</h3>
                <span className="text-[10px] font-bold text-gray-400">Order: {cat.order}</span>
              </div>
              <p className="text-xs text-gray-400 font-light line-clamp-2 mb-4">{cat.description}</p>
              <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-1 ${cat.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                {cat.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white w-full max-w-md p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-display font-bold uppercase tracking-tight">{editingCategory ? 'Edit' : 'Add'} Category</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-2xl"><HiOutlineX /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Name</label>
                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</label>
                <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Display Order</label>
                  <input type="number" value={formData.order} onChange={e => setFormData({...formData, order: e.target.value})} className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" />
                </div>
                <div className="flex items-center pt-6">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="w-4 h-4 text-accent border-secondary rounded-none" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Active</span>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Thumbnail Image {!editingCategory && <span className="text-red-500">*</span>}</label>
                <input 
                  type="file" 
                  required={!editingCategory}
                  onChange={e => setImage(e.target.files[0])} 
                  className="text-xs" 
                />
              </div>
              <button type="submit" className="w-full btn-primary py-4 bg-accent hover:bg-accent-dark">Save Category</button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
