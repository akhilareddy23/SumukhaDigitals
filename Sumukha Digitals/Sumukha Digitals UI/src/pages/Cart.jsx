import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiOutlineTrash, HiPlus, HiMinus, HiOutlineArrowRight } from 'react-icons/hi';
import useCartStore from '../store/useCartStore';

const Cart = () => {
  const { items, updateQuantity, removeItem, getCartTotal, getItemCount } = useCartStore();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-24 text-center">
        <div className="container-custom">
          <h1 className="text-4xl font-display font-bold uppercase tracking-tight mb-6">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-10 max-w-md mx-auto">Looks like you haven't added any premium prints to your cart yet.</p>
          <Link to="/shop" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container-custom">
        <h1 className="text-4xl font-display font-bold uppercase tracking-tight mb-12">Your Cart ({getItemCount()})</h1>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Cart Items */}
          <div className="flex-grow space-y-8">
            <div className="hidden md:grid grid-cols-6 gap-4 pb-4 border-b border-secondary text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              <div className="col-span-3">Product</div>
              <div className="text-center">Quantity</div>
              <div className="text-right">Total</div>
              <div className="text-right">Action</div>
            </div>

            {items.map((item) => (
              <div key={`${item.id}-${JSON.stringify(item.selectedVariants)}`} className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center pb-8 border-b border-secondary">
                <div className="col-span-3 flex items-center space-x-6">
                  <div className="w-24 h-32 bg-secondary flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <Link to={`/product/${item.product.slug}`}>
                      <h3 className="text-base font-bold uppercase tracking-tight hover:text-accent transition-colors">{item.name}</h3>
                    </Link>
                    <div className="text-xs text-gray-500 mt-2 space-y-1">
                      {item.selectedVariants.map((v, i) => (
                        <div key={i}>{v.name}: {v.option}</div>
                      ))}
                    </div>
                    <div className="md:hidden mt-4 text-sm font-bold">₹{item.price}</div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="flex items-center border border-secondary px-2 py-1">
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedVariants, item.quantity - 1)}
                      className="p-1 hover:text-accent transition-colors"
                    >
                      <HiMinus size={14} />
                    </button>
                    <input 
                      type="number" 
                      value={item.quantity} 
                      readOnly
                      className="w-10 text-center bg-transparent border-none focus:ring-0 text-sm font-bold"
                    />
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedVariants, item.quantity + 1)}
                      className="p-1 hover:text-accent transition-colors"
                    >
                      <HiPlus size={14} />
                    </button>
                  </div>
                </div>

                <div className="text-right hidden md:block">
                  <span className="text-sm font-bold">
                    ₹{(item.price + item.selectedVariants.reduce((s, v) => s + (v.priceModifier || 0), 0)) * item.quantity}
                  </span>
                </div>

                <div className="text-right">
                  <button 
                    onClick={() => removeItem(item.id, item.selectedVariants)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                  >
                    <HiOutlineTrash size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Sidebar */}
          <aside className="w-full lg:w-96 bg-secondary/30 p-8 h-fit">
            <h2 className="text-xl font-display font-bold uppercase tracking-tight mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-light">Subtotal</span>
                <span className="font-bold">₹{getCartTotal()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-light">Shipping</span>
                <span className="text-gray-500 italic">Calculated at checkout</span>
              </div>
            </div>

            <div className="pt-6 border-t border-secondary mb-10">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold uppercase tracking-widest">Total</span>
                <span className="text-2xl font-bold">₹{getCartTotal()}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full btn-primary py-4 flex items-center justify-center group"
            >
              Checkout Now
              <HiOutlineArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="mt-8 pt-8 border-t border-secondary">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">We Accept</h4>
              <div className="flex flex-wrap gap-4 grayscale opacity-50">
                {/* Payment Icons Placeholder */}
                <span className="text-xs font-bold border border-gray-400 px-2 py-1">RAZORPAY</span>
                <span className="text-xs font-bold border border-gray-400 px-2 py-1">VISA</span>
                <span className="text-xs font-bold border border-gray-400 px-2 py-1">UPI</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
