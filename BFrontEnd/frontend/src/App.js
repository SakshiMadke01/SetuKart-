import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import UserLogin from './components/UserLogin';
import UserRegistration from './components/UserRegistration';
import AddProduct from './components/AddProduct';
import ViewProducts from './components/ViewProducts';
import AdminLogin from './components/AdminLogin';
import ManageProducts from './components/ManageProducts';
import AddAdmin from './components/AddAdmin';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import CheckoutPage from './components/CheckoutPage';
import PaymentPage from './components/PaymentPage';
import AdminNavbar from './components/AdminNavbar';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import MainNavbar from './components/MainNavbar';

import { CartProvider } from './components/CartContext';
import './components/AdminLayout.css';

function App() {
  const AdminLayout = ({ children }) => (
    <div className="admin-layout">
      <AdminNavbar />
      <div className="admin-layout-content">
        {children}
      </div>
    </div>
  );

  const MainLayout = ({ children }) => (
    <div>
      <MainNavbar />
      <div className="main-layout-content">
        {children}
      </div>
    </div>
  );

  return (
    <CartProvider>
      <Router>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
          <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
          <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />

          {/* User Routes */}
          <Route path="/login" element={<MainLayout><UserLogin /></MainLayout>} />
          <Route path="/register" element={<MainLayout><UserRegistration /></MainLayout>} />
          <Route path="/view-products" element={<ViewProducts />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />

          {/* Checkout Flow */}
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment" element={<PaymentPage />} />

          {/* Admin Routes */}
          <Route path="/add-admin" element={<AddAdmin />} />
          <Route path="/add-product" element={<AdminLayout><AddProduct /></AdminLayout>} />
          <Route path="/manage-products" element={<AdminLayout><ManageProducts /></AdminLayout>} />

          {/* Admin Login */}
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* Logout */}
          <Route path="/logout" element={<Navigate to="/admin-login" />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;