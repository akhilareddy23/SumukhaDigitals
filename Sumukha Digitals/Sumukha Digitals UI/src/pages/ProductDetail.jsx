import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiOutlineChevronLeft, HiOutlineChevronRight, HiPlus, HiMinus, HiOutlineShieldCheck, HiOutlineTruck, HiOutlineRefresh } from 'react-icons/hi';
import api from '../api/axios';
import useCartStore from '../store/useCartStore';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState({});

  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${slug}`);
        setProduct(data);
        // Initialize variants with first option
        if (data.variants) {
          const initialVariants = {};
          data.variants.forEach(v => {
            initialVariants[v.name] = {
              option: v.options[0].label,
              priceModifier: v.options[0].priceModifier
            };
          });
          setSelectedVariants(initialVariants);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Product not found');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug, navigate]);

  const handleVariantChange = (variantName, option) => {
    setSelectedVariants(prev => ({
      ...prev,
      [variantName]: {
        option: option.label,
        priceModifier: option.priceModifier
      }
    }));
  };

  const calculatePrice = () => {
    if (!product) return 0;
    let price = product.price;
    Object.values(selectedVariants).forEach(v => {
      price += v.priceModifier || 0;
    });
    return price;
  };

  const handleAddToCart = () => {
    const variants = Object.entries(selectedVariants).map(([name, val]) => ({
      name,
      option: val.option,
      priceModifier: val.priceModifier
    }));
    addItem(product, quantity, variants);
    toast.success('Added to cart');
  };

  if (loading) return <div className="pt-40 text-center">Loading...</div>;
  if (!product) return null;

  return (
    <div className="pt-24 pb-24 bg-white">
      <div className="container-custom">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-10">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-primary">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-secondary overflow-hidden group">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[selectedImage]?.url} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.images.length > 1 && (
                <>
                  <button 
                    onClick={() => setSelectedImage(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <HiOutlineChevronLeft />
                  </button>
                  <button 
                    onClick={() => setSelectedImage(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <HiOutlineChevronRight />
                  </button>
                </>
              )}
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square bg-secondary border-2 transition-all ${selectedImage === i ? 'border-accent' : 'border-transparent'}`}
                >
                  <img src={img.url} alt={product.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-4 block">
                {product.category?.name}
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tight mb-4">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-2xl font-bold">₹{calculatePrice()}</span>
                {product.compareAtPrice > product.price && (
                  <span className="text-lg text-gray-400 line-through">₹{product.compareAtPrice}</span>
                )}
                {product.compareAtPrice > product.price && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                    Save ₹{product.compareAtPrice - product.price}
                  </span>
                )}
              </div>
              <p className="text-gray-500 font-light leading-relaxed">
                {product.shortDescription || product.description.substring(0, 200) + '...'}
              </p>
            </div>

            {/* Variants */}
            {product.variants?.map((variant) => (
              <div key={variant._id} className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Select {variant.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((option) => (
                    <button
                      key={option._id}
                      onClick={() => handleVariantChange(variant.name, option)}
                      className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all border-2 ${
                        selectedVariants[variant.name]?.option === option.label
                          ? 'border-primary bg-primary text-white'
                          : 'border-secondary text-gray-500 hover:border-primary'
                      }`}
                    >
                      {option.label}
                      {option.priceModifier !== 0 && ` (+₹${option.priceModifier})`}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <div className="flex items-center border-2 border-secondary px-4 py-3">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-1 hover:text-accent">
                  <HiMinus />
                </button>
                <input 
                  type="number" 
                  value={quantity} 
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center bg-transparent border-none focus:ring-0 font-bold"
                />
                <button onClick={() => setQuantity(q => q + 1)} className="p-1 hover:text-accent">
                  <HiPlus />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="btn-primary flex-grow py-4"
              >
                Add to Cart — ₹{calculatePrice() * quantity}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-secondary">
              <div className="flex items-center space-x-3">
                <HiOutlineShieldCheck className="text-2xl text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">Secure <br /> Checkout</span>
              </div>
              <div className="flex items-center space-x-3">
                <HiOutlineTruck className="text-2xl text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">Fast <br /> Delivery</span>
              </div>
              <div className="flex items-center space-x-3">
                <HiOutlineRefresh className="text-2xl text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">Quality <br /> Guarantee</span>
              </div>
            </div>

            {/* Tabs / Accordions */}
            <div className="pt-10 space-y-6">
              <div className="border-b border-secondary pb-4">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Description</h3>
                <div className="text-sm text-gray-500 font-light leading-relaxed prose prose-sm">
                  {product.description}
                </div>
              </div>
              {product.specifications?.length > 0 && (
                <div className="border-b border-secondary pb-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Specifications</h3>
                  <dl className="space-y-2">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="flex justify-between text-xs">
                        <dt className="text-gray-400 font-medium">{spec.key}</dt>
                        <dd className="text-primary font-bold">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
