import React from 'react';
import { Link } from 'react-router-dom';

const AdminNavbar = () => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>🛍️ SetuKart!</div>
      <ul style={styles.navLinks}>
        <li><Link to="/add-product" style={styles.link}>Add Product</Link></li>
        <li><Link to="/manage-products" style={styles.link}>Manage Products</Link></li>
        <li><Link to="/logout" style={styles.link}>Logout</Link></li>
      </ul>
    </nav>
  );
};

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: '#2e7d32',
    color: '#fff',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
  },
  logo: {
    fontSize: '22px',
    fontWeight: 'bold',
  },
  navLinks: {
    listStyle: 'none',
    display: 'flex',
    gap: '25px',
    margin: 0,
    padding: 0,
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '500',
  },
};

export default AdminNavbar;