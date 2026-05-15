import React from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { HiOutlineLocationMarker, HiOutlineLogout, HiOutlineClipboardList, HiOutlineShoppingBag } from 'react-icons/hi';
import useAuthStore from '../store/useAuthStore';

const Account = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return null;

  const menuItems = [
    { name: 'My Orders', path: '/account', icon: HiOutlineClipboardList },
    { name: 'Addresses', path: '/account/addresses', icon: HiOutlineLocationMarker },
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar Nav */}
          <aside className="w-full lg:w-64 space-y-2">
            <div className="p-8 bg-secondary/30 mb-8">
              <h2 className="text-xl font-display font-bold uppercase tracking-tight">{user.name}</h2>
              <p className="text-xs text-gray-400 mt-1">{user.email}</p>
            </div>
            
            <nav className="space-y-1">
              {menuItems.map((item) => (
                <Link 
                  key={item.name}
                  to={item.path} 
                  className={`flex items-center space-x-3 p-4 text-xs font-bold uppercase tracking-widest transition-all ${
                    location.pathname === item.path 
                      ? 'bg-primary text-white' 
                      : 'hover:bg-secondary text-primary'
                  }`}
                >
                  <item.icon size={18} />
                  <span>{item.name}</span>
                </Link>
              ))}
              
              {user.role?.toLowerCase() === 'admin' && (
                <Link to="/admin" className="flex items-center space-x-3 p-4 hover:bg-secondary text-accent text-xs font-bold uppercase tracking-widest transition-all">
                  <HiOutlineShoppingBag size={18} />
                  <span>Admin Panel</span>
                </Link>
              )}
              
              <button 
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 p-4 hover:bg-red-50 text-red-500 text-xs font-bold uppercase tracking-widest transition-all"
              >
                <HiOutlineLogout size={18} />
                <span>Logout</span>
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-grow">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Account;
