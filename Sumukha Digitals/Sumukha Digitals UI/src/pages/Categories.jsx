import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { motion } from 'framer-motion';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) return <div className="pt-40 text-center">Loading...</div>;

  return (
    <div className="pt-24 pb-24 bg-white">
      <div className="bg-secondary/30 py-20 mb-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight mb-4">Categories</h1>
          <p className="text-gray-500 font-light max-w-xl mx-auto">Explore our range of printing services by category.</p>
        </div>
      </div>

      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[500px] bg-secondary overflow-hidden"
            >
              <img 
                src={cat.image?.url || "https://images.unsplash.com/photo-1586075010633-de44f747c8d3?q=80&w=1000"} 
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                <h2 className="text-3xl font-display font-bold uppercase tracking-widest mb-6">{cat.name}</h2>
                <p className="text-center text-sm font-light mb-10 opacity-0 group-hover:opacity-100 transition-all duration-500 max-w-xs">
                  {cat.description || `High-quality ${cat.name.toLowerCase()} printing solutions tailored for your business needs.`}
                </p>
                <Link 
                  to={`/shop?category=${cat._id}`} 
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary"
                >
                  View Collection
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
