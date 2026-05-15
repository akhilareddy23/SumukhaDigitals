import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Categories from './pages/Categories';
import Offers from './pages/Offers';
import Contact from './pages/Contact';
import SupportPages from './pages/SupportPages';
import Account from './pages/Account';
import Orders from './pages/Orders';
import Addresses from './pages/Addresses';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminBanners from './pages/admin/AdminBanners';
import AdminSections from './pages/admin/AdminSections';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';
import AdminOffers from './pages/admin/AdminOffers';
import AdminSeo from './pages/admin/AdminSeo';
import useAuthStore from './store/useAuthStore';
import useCartStore from './store/useCartStore';

const App = () => {
  const { checkAuth, user, loading } = useAuthStore();
  const { initializeCart } = useCartStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Initialize/Sync cart whenever user login state changes
  useEffect(() => {
    if (!loading) {
      initializeCart(user?._id || null);
    }
  }, [user, loading, initializeCart]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="product/:slug" element={<ProductDetail />} />
          <Route path="categories" element={<Categories />} />
          <Route path="offers" element={<Offers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<SupportPages />} />
          <Route path="shipping" element={<SupportPages />} />
          <Route path="terms" element={<SupportPages />} />
          <Route path="privacy" element={<SupportPages />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
          <Route path="account" element={user ? <Account /> : <Navigate to="/login" />}>
            <Route index element={<Orders />} />
            <Route path="addresses" element={<Addresses />} />
            <Route path="orders/:id" element={<div>Order Details Page</div>} />
          </Route>
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={user?.role === 'admin' ? <AdminLayout /> : <Navigate to="/" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="banners" element={<AdminBanners />} />
          <Route path="sections" element={<AdminSections />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="offers" element={<AdminOffers />} />
          <Route path="seo" element={<AdminSeo />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
