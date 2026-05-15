import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch, HiOutlineEye, HiOutlineChevronLeft, HiOutlineX } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const AdminProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    compareAtPrice: '',
    description: '',
    shortDescription: '',
    stock: '',
    isFeatured: false,
    isActive: true,
  });
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [pRes, cRes] = await Promise.all([
        api.get('/products/admin/all'),
        api.get('/categories/admin/all')
      ]);
      setProducts(pRes.data.products);
      setCategories(cRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      price: '',
      compareAtPrice: '',
      description: '',
      shortDescription: '',
      stock: '',
      isFeatured: false,
      isActive: true,
    });
    setImages([]);
    setEditingProduct(null);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category?._id || '',
      price: product.price,
      compareAtPrice: product.compareAtPrice || '',
      description: product.description,
      shortDescription: product.shortDescription || '',
      stock: product.stock,
      isFeatured: product.isFeatured,
      isActive: product.isActive,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    
    // Append simple fields
    const simpleFields = ['name', 'category', 'price', 'compareAtPrice', 'description', 'shortDescription', 'stock', 'isFeatured', 'isActive'];
    simpleFields.forEach(key => {
      data.append(key, formData[key]);
    });

    // Handle complex fields (if they exist in your form)
    if (formData.variants) data.append('variants', JSON.stringify(formData.variants));
    if (formData.specifications) data.append('specifications', JSON.stringify(formData.specifications));
    if (formData.tags) data.append('tags', JSON.stringify(formData.tags));
    if (formData.seo) data.append('seo', JSON.stringify(formData.seo));

    // Only append NEW images
    if (images && images.length > 0) {
      for (let i = 0; i < images.length; i++) {
        if (images[i] instanceof File) {
          data.append('images', images[i]);
        }
      }
    }

    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, data);
        toast.success('Product updated');
      } else {
        await api.post('/products', data);
        toast.success('Product created');
      }
      setIsModalOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const filteredProducts = (products || []).filter(p => 
    p?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-2">Products</h1>
          <p className="text-gray-400 text-sm font-light">Manage your printing catalog and inventory.</p>
        </div>
        <button 
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="btn-primary flex items-center space-x-2 bg-accent hover:bg-accent-dark py-3"
        >
          <HiOutlinePlus />
          <span>Add Product</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex bg-white p-4 border border-secondary shadow-sm">
        <div className="relative flex-grow max-w-md">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/30 border-none pl-12 pr-4 py-3 text-sm focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-secondary shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-secondary/30 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary">
              {filteredProducts.map((p) => (
                <tr key={p._id} className="hover:bg-secondary/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-secondary flex-shrink-0">
                        {p.images && p.images[0] && (
                          <img src={p.images[0].url} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold uppercase tracking-tight">{p.name}</p>
                        {p.isFeatured && <span className="text-[8px] font-bold uppercase tracking-widest text-accent">Featured</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs uppercase tracking-widest text-gray-500">{p.category?.name}</td>
                  <td className="px-6 py-4 text-sm font-bold">₹{p.price}</td>
                  <td className="px-6 py-4 text-xs">{p.stock}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(p)} className="p-2 text-gray-400 hover:text-accent transition-colors"><HiOutlinePencil /></button>
                    <button onClick={() => handleDelete(p._id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><HiOutlineTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="p-8 border-b border-secondary flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-xl font-display font-bold uppercase tracking-tight">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-2xl hover:text-accent transition-colors">
                <HiOutlineX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Product Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</label>
                  <select 
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                  >
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Price (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Compare At Price (₹)</label>
                    <input 
                      type="number" 
                      value={formData.compareAtPrice}
                      onChange={(e) => setFormData({...formData, compareAtPrice: e.target.value})}
                      className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Inventory Stock</label>
                  <input 
                    type="number" 
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="flex items-center space-x-6 pt-4">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})}
                      className="w-4 h-4 text-accent focus:ring-accent border-secondary rounded-none"
                    />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Featured</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={formData.isActive}
                      onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                      className="w-4 h-4 text-accent focus:ring-accent border-secondary rounded-none"
                    />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Active</span>
                  </label>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Short Description</label>
                  <textarea 
                    value={formData.shortDescription}
                    onChange={(e) => setFormData({...formData, shortDescription: e.target.value})}
                    rows={2}
                    className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Description</label>
                  <textarea 
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={5}
                    className="w-full bg-secondary/30 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Product Images {!editingProduct && <span className="text-red-500">*</span>}</label>
                  <input 
                    type="file" 
                    multiple 
                    required={!editingProduct}
                    onChange={(e) => setImages(e.target.files)}
                    className="text-xs file:btn-primary file:py-2 file:px-4 file:mr-4 file:bg-secondary file:text-primary file:border-none cursor-pointer"
                  />
                  <p className="text-[10px] text-gray-400 italic mt-2">Up to 10 images. First image will be primary.</p>
                </div>

                <div className="pt-8 border-t border-secondary flex justify-end space-x-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-8 py-3 text-xs font-bold uppercase tracking-widest hover:text-red-500 transition-colors">Cancel</button>
                  <button type="submit" className="btn-primary px-12 py-3 bg-accent hover:bg-accent-dark">
                    {editingProduct ? 'Update Product' : 'Save Product'}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
