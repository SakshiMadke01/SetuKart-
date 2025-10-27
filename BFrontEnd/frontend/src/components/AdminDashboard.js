import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Welcome to Admin Dashboard</h2>
      <div style={{ marginTop: '30px' }}>
        <Link to="/manage-users">
          <button style={buttonStyle}>Manage Users</button>
        </Link>
        <Link to="/manage-products">
          <button style={buttonStyle}>Manage Products</button>
        </Link>
        <Link to="/manage-orders">
          <button style={buttonStyle}>Manage Orders</button>
        </Link>
        <Link to="/reports">
          <button style={buttonStyle}>Reports</button>
        </Link>
      </div>
    </div>
  );
};

const buttonStyle = {
  margin: '10px',
  padding: '10px 20px',
  fontSize: '16px',
  cursor: 'pointer'
};

export default AdminDashboard;
