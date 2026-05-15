import React from 'react';
import { HiOutlineX, HiOutlineTrash, HiPlus, HiMinus } from 'react-icons/hi';
import { Link, useNavigate } from 'react-router-dom';
import useCartStore from '../../store/useCartStore';

const CartDrawer = () => {
  const { isDrawerOpen, toggleDrawer, items, updateQuantity, removeItem, getCartTotal } = useCartStore();
  const navigate = useNavigate();

  if (!isDrawerOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm animate-fade-in"
        onClick={toggleDrawer}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col animate-slide-left overflow-hidden">
        <div className="p-6 border-b border-secondary flex items-center justify-between">
          <h2 className="text-xl font-display font-bold">Shopping Cart</h2>
          <button 
            onClick={toggleDrawer}
            className="text-2xl text-primary hover:text-accent transition-colors"
          >
            <HiOutlineX />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-gray-500 mb-6">Your cart is empty</p>
              <button 
                onClick={() => { toggleDrawer(); navigate('/shop'); }}
                className="btn-primary"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${JSON.stringify(item.selectedVariants)}`} className="flex space-x-4">
                <div className="w-20 h-24 bg-secondary flex-shrink-0">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between mb-1">
                    <h3 className="text-sm font-semibold text-primary">{item.name}</h3>
                    <button 
                      onClick={() => removeItem(item.id, item.selectedVariants)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                  <div className="text-xs text-gray-500 mb-3">
                    {item.selectedVariants.map(v => `${v.name}: ${v.option}`).join(', ')}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-secondary">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedVariants, item.quantity - 1)}
                        className="p-1 hover:text-accent transition-colors"
                      >
                        <HiMinus size={14} />
                      </button>
                      <span className="px-3 text-xs font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedVariants, item.quantity + 1)}
                        className="p-1 hover:text-accent transition-colors"
                      >
                        <HiPlus size={14} />
                      </button>
                    </div>
                    <span className="text-sm font-bold">₹{(item.price + item.selectedVariants.reduce((s, v) => s + (v.priceModifier || 0), 0)) * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-secondary bg-secondary/30">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-500">Subtotal</span>
              <span className="text-lg font-bold">₹{getCartTotal()}</span>
            </div>
            <p className="text-[10px] text-gray-400 mb-6">Taxes and shipping calculated at checkout</p>
            <div className="grid grid-cols-1 gap-3">
              <button 
                onClick={() => { toggleDrawer(); navigate('/cart'); }}
                className="btn-outline w-full py-3"
              >
                View Cart
              </button>
              <button 
                onClick={() => { toggleDrawer(); navigate('/checkout'); }}
                className="btn-primary w-full py-3"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
