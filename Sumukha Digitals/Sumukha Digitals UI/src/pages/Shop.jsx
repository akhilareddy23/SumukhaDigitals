import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { HiOutlineAdjustments, HiOutlineX } from 'react-icons/hi';
import api from '../api/axios';
import useCartStore from '../store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';

// Simple debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [totalProducts, setTotalProducts] = useState(0);

  // Local state for price inputs to allow smooth typing
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  
  const debouncedMinPrice = useDebounce(minPrice, 500);
  const debouncedMaxPrice = useDebounce(maxPrice, 500);

  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get(`/products?${searchParams.toString()}`),
          api.get('/categories'),
        ]);
        setProducts(productsRes.data.products);
        setTotalProducts(productsRes.data.total);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error('Error fetching shop data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [searchParams]);

  const handleFilterChange = useCallback((key, value) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      next.set('page', '1');
      return next;
    });
  }, [setSearchParams]);

  // Sync debounced prices to search params
  useEffect(() => {
    handleFilterChange('minPrice', debouncedMinPrice);
  }, [debouncedMinPrice, handleFilterChange]);

  useEffect(() => {
    handleFilterChange('maxPrice', debouncedMaxPrice);
  }, [debouncedMaxPrice, handleFilterChange]);

  const handleSortChange = (e) => {
    const val = e.target.value;
    setSortBy(val);
    handleFilterChange('sort', val);
  };

  const clearAllFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setSearchParams({});
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-secondary/30 py-20 mb-12">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Premium Catalog</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tightest mb-6">Our Collection</h1>
            <p className="text-gray-500 font-light max-w-xl mx-auto leading-relaxed">
              Explore our curated selection of high-end printing solutions, engineered for clarity and crafted for impact.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom pb-24">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 pb-8 border-b border-secondary gap-6">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em] hover:text-accent transition-colors py-2"
            >
              <HiOutlineAdjustments className="text-lg" />
              <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
            </button>
            <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] border-l border-secondary pl-6">{totalProducts} Products Available</span>
            {(searchParams.toString() !== '' && searchParams.toString() !== 'page=1') && (
              <button 
                onClick={clearAllFilters}
                className="flex items-center space-x-1 text-[9px] font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors border border-accent/20 px-3 py-1 ml-4"
              >
                <HiOutlineX />
                <span>Clear All</span>
              </button>
            )}
          </div>

          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Sort By</label>
              <select 
                value={sortBy}
                onChange={handleSortChange}
                className="text-[10px] font-bold uppercase tracking-[0.2em] bg-transparent border-none focus:ring-0 cursor-pointer text-primary"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="hidden lg:block overflow-hidden sticky top-32 h-fit flex-shrink-0"
              >
                <div className="w-[260px] pr-8 space-y-12">
                  {/* Categories */}
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-primary border-b border-secondary pb-4">Categories</h3>
                    <ul className="space-y-4">
                      <li>
                        <button 
                          onClick={() => handleFilterChange('category', '')}
                          className={`text-xs uppercase tracking-widest transition-all text-left w-full ${!searchParams.get('category') ? 'text-accent font-bold pl-2 border-l-2 border-accent' : 'text-gray-400 hover:text-primary hover:pl-2'}`}
                        >
                          All Products
                        </button>
                      </li>
                      {categories.map((cat) => (
                        <li key={cat._id}>
                          <button 
                            onClick={() => handleFilterChange('category', cat._id)}
                            className={`text-xs uppercase tracking-widest transition-all text-left w-full ${searchParams.get('category') === cat._id ? 'text-accent font-bold pl-2 border-l-2 border-accent' : 'text-gray-400 hover:text-primary hover:pl-2'}`}
                          >
                            {cat.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-primary border-b border-secondary pb-4">Price Range</h3>
                    <div className="space-y-6">
                      <div className="flex items-center space-x-3">
                        <div className="relative flex-grow">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400">₹</span>
                          <input 
                            type="number" 
                            placeholder="Min" 
                            value={minPrice}
                            className="w-full bg-secondary/30 border-none text-[10px] font-bold py-3 pl-8 pr-3 focus:ring-1 focus:ring-accent"
                            onChange={(e) => setMinPrice(e.target.value)}
                          />
                        </div>
                        <span className="text-gray-300">—</span>
                        <div className="relative flex-grow">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400">₹</span>
                          <input 
                            type="number" 
                            placeholder="Max" 
                            value={maxPrice}
                            className="w-full bg-secondary/30 border-none text-[10px] font-bold py-3 pl-8 pr-3 focus:ring-1 focus:ring-accent"
                            onChange={(e) => setMaxPrice(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <main className="flex-grow">
            {loading ? (
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${showFilters ? 'lg:grid-cols-2 xl:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'} gap-x-10 gap-y-16`}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-secondary aspect-[3/4] mb-6" />
                    <div className="h-3 bg-secondary w-3/4 mb-3" />
                    <div className="h-3 bg-secondary w-1/4" />
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-32 bg-secondary/10 border border-dashed border-secondary">
                <p className="text-gray-500 font-light mb-8">No products found matching your criteria.</p>
                <button 
                  onClick={clearAllFilters}
                  className="bg-primary text-white px-10 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-accent transition-all duration-300"
                >
                  Reset Gallery
                </button>
              </div>
            ) : (
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${showFilters ? 'lg:grid-cols-2 xl:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'} gap-x-10 gap-y-16`}>
                {products.map((product) => (
                  <motion.div 
                    layout
                    key={product._id} 
                    className="group"
                    whileHover={{ y: -5 }}
                  >
                    <div className="relative aspect-[3/4] bg-secondary overflow-hidden mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                      <img 
                        src={product.images[0]?.url} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-white/10 backdrop-blur-md border-t border-white/20">
                        <button 
                          onClick={() => addItem(product)}
                          className="w-full bg-white text-primary py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-300 shadow-lg"
                        >
                          Quick Add
                        </button>
                      </div>
                      {product.compareAtPrice > product.price && (
                        <span className="absolute top-6 left-6 bg-accent text-white text-[9px] font-bold px-3 py-1 uppercase tracking-[0.2em] shadow-lg">
                          Special Offer
                        </span>
                      )}
                    </div>
                    <Link to={`/product/${product.slug}`}>
                      <h3 className="text-[11px] font-bold uppercase tracking-wider mb-2 hover:text-accent transition-colors duration-300">{product.name}</h3>
                    </Link>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-primary">₹{product.price}</span>
                      {product.compareAtPrice > product.price && (
                        <span className="text-xs text-gray-400 line-through">₹{product.compareAtPrice}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
