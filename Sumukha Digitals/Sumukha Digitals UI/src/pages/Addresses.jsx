import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePlus, HiOutlineX, HiOutlineLocationMarker, HiOutlineTrash } from 'react-icons/hi';
import useAuthStore from '../store/useAuthStore';
import api from '../api/axios';

const Addresses = () => {
  const { user, checkAuth } = useAuthStore();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    label: 'Home',
    street: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false
  });
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Get existing addresses or empty array
      const existingAddresses = user?.addresses || [];
      
      // If setting as default, unset others
      const updatedAddresses = formData.isDefault 
        ? existingAddresses.map(addr => ({ ...addr, isDefault: false }))
        : [...existingAddresses];
      
      updatedAddresses.push(formData);

      await api.put('/auth/profile', { addresses: updatedAddresses });
      await checkAuth(); // Refresh user data in store
      setIsAdding(false);
      setFormData({
        label: 'Home',
        street: '',
        city: '',
        state: '',
        pincode: '',
        isDefault: false
      });
    } catch (error) {
      console.error('Error saving address:', error);
      alert('Failed to save address. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAddress = async (index) => {
    if (!window.confirm('Are you sure you want to delete this address?')) return;
    
    try {
      const updatedAddresses = user.addresses.filter((_, i) => i !== index);
      await api.put('/auth/profile', { addresses: updatedAddresses });
      await checkAuth();
    } catch (error) {
      console.error('Error deleting address:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-display font-bold uppercase tracking-tight">My Addresses</h1>
        {!isAdding && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors"
          >
            <HiOutlinePlus size={16} />
            <span>Add New Address</span>
          </button>
        )}
      </div>
      
      <AnimatePresence mode="wait">
        {isAdding ? (
          <motion.div
            key="add-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-secondary/20 p-8 md:p-12"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">New Delivery Address</h2>
              <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-primary">
                <HiOutlineX size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Address Label</label>
                <select 
                  name="label"
                  value={formData.label}
                  onChange={handleInputChange}
                  className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                >
                  <option value="Home">Home</option>
                  <option value="Office">Office</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Street Address</label>
                <input 
                  type="text" 
                  name="street"
                  value={formData.street}
                  onChange={handleInputChange}
                  required 
                  className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" 
                  placeholder="House No, Building Name, Street" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">City</label>
                  <input 
                    type="text" 
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required 
                    className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">State</label>
                  <input 
                    type="text" 
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required 
                    className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pincode</label>
                  <input 
                    type="text" 
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    required 
                    className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent" 
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-4">
                <input 
                  type="checkbox" 
                  id="isDefault" 
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                  className="text-accent focus:ring-accent h-4 w-4" 
                />
                <label htmlFor="isDefault" className="text-xs text-gray-500 font-light">Set as default shipping address</label>
              </div>

              <div className="flex space-x-4 pt-6">
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="bg-primary text-white px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-accent transition-all duration-300 disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : 'Save Address'}
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsAdding(false)}
                  className="px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-primary transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="address-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {!user?.addresses || user.addresses.length === 0 ? (
              <div className="text-center py-24 border-2 border-dashed border-secondary">
                <p className="text-gray-400 mb-8 font-light italic">You have no saved addresses yet.</p>
                <button 
                  onClick={() => setIsAdding(true)}
                  className="bg-primary text-white px-12 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-accent transition-all duration-300"
                >
                  Create Your First Address
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {user.addresses.map((address, index) => (
                  <div key={address._id || index} className="border border-secondary p-8 relative group hover:border-accent transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="bg-secondary px-2 py-1 text-[8px] font-bold uppercase tracking-widest">{address.label}</span>
                        {address.isDefault && (
                          <span className="text-[8px] font-bold uppercase tracking-widest text-accent">Default</span>
                        )}
                      </div>
                      <button 
                        onClick={() => handleDeleteAddress(index)}
                        className="text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <HiOutlineTrash size={16} />
                      </button>
                    </div>
                    <div className="flex items-start space-x-3">
                      <HiOutlineLocationMarker className="text-accent mt-1 flex-shrink-0" size={18} />
                      <div className="text-sm font-light text-gray-500 leading-relaxed">
                        <p className="font-bold text-primary mb-1">{user.name}</p>
                        <p>{address.street}</p>
                        <p>{address.city}, {address.state} - {address.pincode}</p>
                        <p className="mt-2 text-xs font-medium text-gray-400">Phone: {user.phone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Addresses;
