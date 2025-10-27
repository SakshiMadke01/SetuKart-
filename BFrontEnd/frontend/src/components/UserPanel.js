import React from 'react';
import { Link } from 'react-router-dom';
import './UserPanel.css';

const UserPanel = () => {
  return (
    <div className="user-panel-container">
      <h2>Admin Dashboard</h2>
      <Link to="/manage-products">
        <button>View Products</button>
      </Link>
      <Link to="/add-product">
        <button>Add Product</button>
      </Link>
    </div>
  );
};

export default UserPanel;