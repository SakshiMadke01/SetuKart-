// AdminLogout.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any admin authentication tokens or session storage
    localStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminSession');

    // Redirect to admin login
    navigate('/admin-login');
  }, [navigate]);

  return null; // No UI needed
};

export default AdminLogout;