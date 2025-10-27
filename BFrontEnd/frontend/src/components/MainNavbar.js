import React from 'react';
import { Link } from 'react-router-dom';
import './MainNavbar.css';

const MainNavbar = () => {
  return (
    <nav className="main-navbar">
    
        <Link to="/">🛍️ SetuKart</Link>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>    
        <Link to="/contact">Contact</Link>    
        <Link to="/login">Login</Link>    
        <Link to="/register">Register</Link>    
      
    </nav>
  );
};

export default MainNavbar;