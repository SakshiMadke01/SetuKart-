// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== '') {
      navigate(`/view-products?search=${encodeURIComponent(query)}`);
    } else if (location.pathname !== '/view-products') {
      navigate('/view-products');
    }
  };

  return (
    <nav className="navbar">
     <div className="navbar-logo">🛍️ SetuKart!</div>

      <div className="navbar-center">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">🔍</button>
        </form>
      </div>
        <div className="navbar-right">
        <Link to="/view-products">Products</Link>
        <Link to="/cart">🛒 Cart</Link>
        <Link to="/wishlist">❤️ Wishlist</Link>
        <Link to="/login">Logout</Link>
      </div>
    </nav>
  );
};

export default Navbar;
