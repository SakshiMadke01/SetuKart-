import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 
import './AddAdmin.css'; // Make sure this file exists

const AddAdmin = () => {
  const navigate = useNavigate(); 
  const [admin, setAdmin] = useState({
    adminName: '',
    adminEmail: '',
    adminPassword: '',
    adminNumber: ''
  });

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/admins', admin);
      console.log(res.data);
      alert('Admin added successfully');
      setAdmin({
        adminName: '',
        adminEmail: '',
        adminPassword: '',
        adminNumber: ''
      });
      navigate('/admin-login');
    } catch (err) {
      console.error(err);
      alert('Failed to add admin');
    }
  };

  return (
    <div className="add-admin-container">
      <h2>Add Admin</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="adminName">Name:</label>
          <input
            type="text"
            id="adminName"
            name="adminName"
            value={admin.adminName}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="adminEmail">Email:</label>
          <input
            type="email"
            id="adminEmail"
            name="adminEmail"
            value={admin.adminEmail}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="adminPassword">Password:</label>
          <input
            type="password"
            id="adminPassword"
            name="adminPassword"
            value={admin.adminPassword}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="adminNumber">Contact Number:</label>
          <input
            type="text"
            id="adminNumber"
            name="adminNumber"
            value={admin.adminNumber}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddAdmin;
