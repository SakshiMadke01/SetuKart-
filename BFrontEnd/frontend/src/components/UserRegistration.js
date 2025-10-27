import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './UserRegistration.css';

const UserRegistration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    uname: '',
    uemail: '',
    upassword: '',
    unumber: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/users', formData);
      setMessage('User registered successfully!');
      setFormData({ uname: '', uemail: '', upassword: '', unumber: '' });
      navigate('/login');
    } catch (error) {
      console.error('Registration failed:', error);
      setMessage('Registration failed. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <h2>User Registration</h2>
      {message && (
        <p
          className="error-message"
          style={{ color: message.includes('successfully') ? 'green' : 'red' }}
        >
          {message}
        </p>
      )}
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="uname"
            value={formData.uname}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="uemail"
            value={formData.uemail}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="upassword"
            value={formData.upassword}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Mobile Number:</label>
          <input
            type="number"
            name="unumber"
            value={formData.unumber}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default UserRegistration;