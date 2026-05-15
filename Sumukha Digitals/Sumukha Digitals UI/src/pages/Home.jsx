import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';
import api from '../api/axios';

const Home = () => {
  const [banners, setBanners] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [bannersRes, productsRes, categoriesRes] = await Promise.all([
          api.get('/admin/banners'),
          api.get('/products?featured=true&limit=4'),
          api.get('/categories'),
        ]);
        setBanners(bannersRes.data);
        setFeaturedProducts(productsRes.data.products);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-black">
        {banners.length > 0 ? (
          <div className="absolute inset-0">
            <img 
              src={banners[0].image.url} 
              alt={banners[0].title}
              className="w-full h-full object-cover"
            />
            {/* Deep left gradient to anchor the text to the side */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent z-10" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-primary">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
          </div>
        )}

        {/* Removed container-custom to allow true left alignment to the page edge */}
        <div className="w-full px-6 md:px-16 lg:px-24 relative z-20 text-white">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block text-accent font-bold tracking-[0.3em] uppercase text-[10px] mb-4 bg-accent/10 px-3 py-1 border border-accent/20">
                {banners[0]?.label || "Next Gen Printing"}
              </span>
              
              <h1 className="text-4xl md:text-6xl font-display font-bold leading-[1.1] mb-6 tracking-tight">
                {banners[0]?.title || "Precision Printing. Premium Results."}
              </h1>
              
              <p className="text-base md:text-lg text-gray-200 mb-10 font-light leading-relaxed max-w-lg">
                {banners[0]?.subtitle || "From concept to creation, we deliver excellence in every pixel and paper fiber."}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/shop" 
                  className="bg-accent hover:bg-white text-white hover:text-primary px-8 py-4 font-bold uppercase tracking-widest text-[11px] transition-all duration-300 flex items-center justify-center group shadow-xl"
                >
                  Shop Collection
                  <HiOutlineArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
                
                <Link 
                  to="/contact" 
                  className="border-2 border-white/20 hover:border-white text-white px-8 py-4 font-bold uppercase tracking-widest text-[11px] transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
                >
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-secondary">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl mb-4 font-display font-bold">Shop by Category</h2>
              <div className="h-1 w-20 bg-accent" />
            </div>
            <Link to="/categories" className="text-sm font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors pb-1 border-b border-primary/20 hover:border-accent">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.slice(0, 3).map((cat, i) => (
              <motion.div
                key={cat._id}
                whileHover={{ y: -10 }}
                className="group relative h-[400px] bg-white overflow-hidden shadow-sm"
              >
                <img 
                  src={cat.image?.url || "https://images.unsplash.com/photo-1586075010633-de44f747c8d3?q=80&w=1000"} 
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 className="text-2xl mb-4 font-display font-bold">{cat.name}</h3>
                  <Link to={`/shop?category=${cat._id}`} className="text-xs font-bold uppercase tracking-widest border-b border-white/50 pb-1 hover:border-white transition-all inline-flex items-center">
                    Explore
                    <HiOutlineArrowRight className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl mb-6 font-display font-bold tracking-tight">Bestsellers</h2>
            <p className="text-gray-500 font-light">Our most popular printing services, loved by businesses across the country.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {featuredProducts.map((product) => (
              <div key={product._id} className="group">
                <div className="relative aspect-[3/4] bg-secondary overflow-hidden mb-4 shadow-sm">
                  <img 
                    src={product.images[0]?.url} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full btn-primary py-2 text-xs font-bold uppercase tracking-widest">
                      Quick Add
                    </button>
                  </div>
                  {product.compareAtPrice > product.price && (
                    <span className="absolute top-4 left-4 bg-accent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                      Sale
                    </span>
                  )}
                </div>
                <Link to={`/product/${product.slug}`}>
                  <h3 className="text-sm font-bold mb-1 hover:text-accent transition-colors uppercase tracking-tight">{product.name}</h3>
                </Link>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold">₹{product.price}</span>
                  {product.compareAtPrice > product.price && (
                    <span className="text-xs text-gray-400 line-through">₹{product.compareAtPrice}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Section */}
      <section className="parallax-bg relative py-32 flex items-center justify-center text-center text-white" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?q=80&w=2000)' }}>
        <div className="absolute inset-0 bg-primary/70" />
        <div className="container-custom relative z-10">
          <span className="text-accent text-sm font-bold uppercase tracking-[0.3em] mb-6 block">Limited Time Offer</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tight">20% Off All Business Bundles</h2>
          <p className="text-lg text-gray-300 max-w-xl mx-auto mb-12 font-light">Level up your brand identity with our curated business starter packs. Everything you need to get noticed.</p>
          <Link to="/shop" className="btn-primary bg-accent hover:bg-white hover:text-primary px-10 py-5 font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-xl">
            Claim Offer
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary/50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center p-8 bg-white shadow-sm border border-secondary">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, star) => (
                    <span key={star} className="text-accent text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 font-light">"The quality of the business cards exceeded my expectations. The colors were spot on and the paper feel is premium."</p>
                <div className="font-display font-bold text-xs tracking-widest uppercase">Rahul Sharma</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Founders Lab</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
