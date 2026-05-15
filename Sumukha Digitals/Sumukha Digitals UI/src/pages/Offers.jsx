import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineTag, HiOutlineArrowRight } from 'react-icons/hi';

const Offers = () => {
  const currentOffers = [
    {
      id: 1,
      title: "Business Starter Pack",
      discount: "20% OFF",
      description: "Includes 500 Premium Business Cards and 100 Letterheads.",
      code: "STARTUP20",
      image: "https://images.unsplash.com/photo-1586075010633-de44f747c8d3?q=80&w=1000",
      color: "bg-accent"
    },
    {
      id: 2,
      title: "Bulk Banner Printing",
      discount: "15% OFF",
      description: "Special pricing for orders over 5 large scale outdoor banners.",
      code: "BANNER15",
      image: "https://images.unsplash.com/photo-1541746972996-4e0b0f43e03a?q=80&w=1000",
      color: "bg-primary"
    },
    {
      id: 3,
      title: "Custom Stickers",
      discount: "BUY 2 GET 1",
      description: "Get a free roll of custom product stickers with any 2 rolls purchased.",
      code: "STICKERFREE",
      image: "https://images.unsplash.com/photo-1572375927083-503463a557c1?q=80&w=1000",
      color: "bg-secondary-dark"
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header Section */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Exclusive Deals</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tightest mb-6">Current Offers</h1>
            <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Premium quality doesn't always have to come at a premium price. Explore our limited-time promotions designed to help your brand grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="py-24">
        <div className="container-custom">
          <div className="space-y-12">
            {currentOffers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} bg-secondary/30 overflow-hidden group`}
              >
                <div className="w-full md:w-1/2 h-[400px] overflow-hidden">
                  <img 
                    src={offer.image} 
                    alt={offer.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
                <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
                  <div className="flex items-center space-x-3 mb-6">
                    <HiOutlineTag className="text-accent text-2xl" />
                    <span className="text-accent font-bold tracking-widest uppercase text-sm">{offer.discount}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 tracking-tight">{offer.title}</h2>
                  <p className="text-gray-500 font-light leading-relaxed mb-8">
                    {offer.description}
                  </p>
                  <div className="flex items-center space-x-6">
                    <div className="bg-white border-2 border-dashed border-accent/30 px-6 py-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Coupon Code</span>
                      <span className="font-bold tracking-widest text-primary">{offer.code}</span>
                    </div>
                    <Link to="/shop" className="text-sm font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors flex items-center group">
                      Shop Now
                      <HiOutlineArrowRight className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-secondary">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-6">Never Miss An Offer</h2>
          <p className="text-gray-500 mb-10 font-light">Subscribe to our newsletter and be the first to know about new deals, products, and printing tips.</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-grow bg-white border-none px-6 py-4 text-sm focus:ring-1 focus:ring-accent"
              required
            />
            <button type="submit" className="bg-primary text-white px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all duration-300">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Offers;
