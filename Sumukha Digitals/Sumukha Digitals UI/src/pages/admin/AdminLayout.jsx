import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  HiOutlineChartBar, HiOutlineCube, HiOutlineCollection, HiOutlineTag, 
  HiOutlinePhotograph, HiOutlineShoppingBag, HiOutlineUsers, HiOutlineGlobe,
  HiOutlineHome, HiOutlineLogout, HiOutlineEye
} from 'react-icons/hi';
import useAuthStore from '../../store/useAuthStore';
import Header from '../../components/layout/Header';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: HiOutlineChartBar },
    { name: 'Products', path: '/admin/products', icon: HiOutlineCube },
    { name: 'Categories', path: '/admin/categories', icon: HiOutlineCollection },
    { name: 'Banners', path: '/admin/banners', icon: HiOutlinePhotograph },
    { name: 'Home Sections', path: '/admin/sections', icon: HiOutlineHome },
    { name: 'Orders', path: '/admin/orders', icon: HiOutlineShoppingBag },
    { name: 'Users', path: '/admin/users', icon: HiOutlineUsers },
    { name: 'Offers', path: '/admin/offers', icon: HiOutlineTag },
    { name: 'SEO', path: '/admin/seo', icon: HiOutlineGlobe },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      {/* Main Header included for easy navigation back to store */}
      <Header />
      
      <div className="flex h-[calc(100vh-80px)] pt-20">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-secondary flex flex-col overflow-y-auto">
          <div className="p-6 border-b border-secondary flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Admin Control</h2>
            <Link to="/" className="text-accent hover:text-primary transition-colors" title="View Store">
              <HiOutlineEye size={18} />
            </Link>
          </div>
          
          <nav className="flex-grow p-4 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                  (item.path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(item.path))
                    ? 'bg-primary text-white'
                    : 'text-gray-500 hover:bg-secondary'
                }`}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-secondary">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-all"
            >
              <HiOutlineLogout size={18} />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-grow overflow-y-auto p-8 lg:p-12">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
