import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import { toast } from 'react-hot-toast';
import { HiOutlineChevronLeft, HiOutlineLockClosed } from 'react-icons/hi';

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    }
    if (items.length === 0) {
      navigate('/shop');
    }
  }, [isAuthenticated, items, navigate]);

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Create Order in Backend
      const orderPayload = {
        items: items.map(item => ({
          product: item.id,
          quantity: item.quantity,
          selectedVariants: item.selectedVariants
        })),
        shippingAddress: address,
        paymentMethod: 'razorpay',
      };

      const { data: order } = await api.post('/orders', orderPayload);

      // 2. Load Razorpay Script
      const res = await loadRazorpay();
      if (!res) {
        toast.error('Razorpay SDK failed to load');
        setLoading(false);
        return;
      }

      // 3. Create Razorpay Order
      const { data: razorOrder } = await api.post('/orders/razorpay', {
        amount: order.totalAmount,
        orderId: order._id
      });

      // 4. Initialize Razorpay Options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_your_key', // Replace with real key in .env
        amount: razorOrder.amount,
        currency: razorOrder.currency,
        name: 'Sumukha Digitals',
        description: `Order ${order.orderNumber}`,
        order_id: razorOrder.id,
        handler: async (response) => {
          try {
            // 5. Verify Payment
            const verifyPayload = {
              ...response,
              orderId: order._id
            };
            await api.post('/orders/verify-payment', verifyPayload);
            toast.success('Payment Successful!');
            clearCart();
            navigate(`/account/orders/${order._id}`);
          } catch (error) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: address.name,
          email: user?.email,
          contact: address.phone
        },
        theme: {
          color: '#1a1a1a'
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  return (
    <div className="pt-32 pb-24 bg-secondary/10">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Checkout Form */}
          <div className="flex-grow">
            <button 
              onClick={() => navigate('/cart')}
              className="flex items-center text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors mb-8"
            >
              <HiOutlineChevronLeft className="mr-1" />
              Back to Cart
            </button>

            <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-10">Checkout</h1>

            <form onSubmit={handlePayment} className="space-y-12">
              <section>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center">
                  <span className="w-6 h-6 bg-primary text-white flex items-center justify-center rounded-full text-[10px] mr-3">1</span>
                  Shipping Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={address.name}
                      onChange={handleInputChange}
                      className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent shadow-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={address.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent shadow-sm"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Street Address</label>
                    <input 
                      type="text" 
                      name="street"
                      required
                      value={address.street}
                      onChange={handleInputChange}
                      placeholder="House No, Street, Area"
                      className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent shadow-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">City</label>
                    <input 
                      type="text" 
                      name="city"
                      required
                      value={address.city}
                      onChange={handleInputChange}
                      className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent shadow-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">State</label>
                    <input 
                      type="text" 
                      name="state"
                      required
                      value={address.state}
                      onChange={handleInputChange}
                      className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent shadow-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pincode</label>
                    <input 
                      type="text" 
                      name="pincode"
                      required
                      value={address.pincode}
                      onChange={handleInputChange}
                      className="w-full bg-white border-none px-4 py-3 text-sm focus:ring-1 focus:ring-accent shadow-sm"
                    />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center">
                  <span className="w-6 h-6 bg-primary text-white flex items-center justify-center rounded-full text-[10px] mr-3">2</span>
                  Payment Method
                </h3>
                <div className="p-6 bg-white shadow-sm border border-accent flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 rounded-full border-4 border-accent" />
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest">Razorpay / UPI / Cards</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Safe and Secure Payment Gateway</p>
                    </div>
                  </div>
                  <HiOutlineLockClosed className="text-accent text-xl" />
                </div>
              </section>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-primary py-5 mt-4 flex items-center justify-center disabled:opacity-50"
              >
                {loading ? "Processing..." : `Pay ₹${total}`}
              </button>
            </form>
          </div>

          {/* Summary Sidebar */}
          <aside className="w-full lg:w-96">
            <div className="bg-white p-8 shadow-sm border border-secondary sticky top-24">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-8">In Your Cart</h2>
              
              <div className="space-y-6 mb-8 max-h-80 overflow-y-auto pr-2">
                {items.map((item, i) => (
                  <div key={i} className="flex space-x-4">
                    <div className="w-16 h-20 bg-secondary flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-xs font-bold uppercase tracking-tight">{item.name}</h4>
                      <p className="text-[10px] text-gray-400 uppercase mt-1">Qty: {item.quantity}</p>
                      <p className="text-xs font-bold mt-2">₹{(item.price + item.selectedVariants.reduce((s, v) => s + (v.priceModifier || 0), 0)) * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-secondary text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Subtotal</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">GST (18%)</span>
                  <span className="font-medium">₹{tax}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between pt-4 text-lg">
                  <span className="font-bold uppercase tracking-tighter">Total</span>
                  <span className="font-bold">₹{total}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
