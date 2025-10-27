import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddAdmin.css'; // Reuse existing styles

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Send correct keys to backend
      const response = await axios.post('http://localhost:8080/api/admins/login', {
        adminEmail: email,
        adminPassword: password,
      });

      if (response.status === 200 && response.data === 'success') {
        setMessage('Login successful!');
        // Redirect to dashboard or admin page
        navigate('/manage-products');
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        setMessage('Invalid email or password!');
      } else {
        setMessage('Error during login!');
        console.error('Login error:', error);
      }
    }
  };

  return (
    <div className="add-admin-container">
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {message && <p style={{ marginTop: '10px', color: 'red' }}>{message}</p>}
    </div>
  );
};

export default AdminLogin;
