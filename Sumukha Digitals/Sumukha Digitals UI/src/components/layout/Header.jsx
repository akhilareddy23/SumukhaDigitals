import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HiOutlineShoppingBag, HiOutlineUser, HiOutlineSearch, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import useCartStore from '../../store/useCartStore';
import useAuthStore from '../../store/useAuthStore';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toggleDrawer, getItemCount } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'Offers', path: '/offers' },
    { name: 'Contact', path: '/contact' },
  ];

  const headerActive = isScrolled || !isHomePage;

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        headerActive 
          ? 'bg-white shadow-xl py-3' 
          : 'bg-white/5 backdrop-blur-md py-6 border-b border-white/10'
      }`}
    >
      {/* Updated to match the hero section padding for perfect left-alignment */}
      <div className="w-full px-6 md:px-16 lg:px-24 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button 
          className={`lg:hidden text-2xl p-2 transition-colors ${
            headerActive ? 'text-primary' : 'text-white'
          }`}
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <HiOutlineMenu />
        </button>

        {/* Logo */}
        <Link 
          to="/" 
          className={`text-2xl font-display font-bold tracking-tighter transition-colors ${
            headerActive ? 'text-primary' : 'text-white'
          }`}
        >
          SUMUKHA<span className="text-accent">DIGITALS</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-bold uppercase tracking-widest transition-colors link-underline ${
                headerActive ? 'text-primary hover:text-accent' : 'text-white hover:text-accent'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center space-x-6">
          <button className={`text-xl transition-colors ${
            headerActive ? 'text-primary hover:text-accent' : 'text-white hover:text-accent'
          }`}>
            <HiOutlineSearch />
          </button>
          
          <Link to={isAuthenticated ? "/account" : "/login"} className={`text-xl transition-colors ${
            headerActive ? 'text-primary hover:text-accent' : 'text-white hover:text-accent'
          }`}>
            <HiOutlineUser />
          </Link>

          <button 
            className={`relative text-xl transition-colors ${
              headerActive ? 'text-primary hover:text-accent' : 'text-white hover:text-accent'
            }`}
            onClick={toggleDrawer}
          >
            <HiOutlineShoppingBag />
            {getItemCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                {getItemCount()}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white animate-fade-in lg:hidden">
          <div className="p-6 flex flex-col h-full">
            <div className="flex items-center justify-between mb-10">
              <span className="text-xl font-display font-bold">MENU</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-2xl">
                <HiOutlineX />
              </button>
            </div>
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="text-2xl font-display font-medium hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-10 border-t border-secondary">
              {isAuthenticated ? (
                <button 
                  onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                  className="text-lg font-medium text-red-500"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
