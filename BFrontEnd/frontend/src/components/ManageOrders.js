import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:8080/allOrders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>All Orders History</h2>
      {orders.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No orders found.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Date</th>
              <th>User ID</th>
              <th>User Name</th>
              <th>User Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.oId}>
                <td>{order.oId}</td>
                <td>{order.oName}</td>
                <td>₹{order.oPrice}</td>
                <td>{order.oQuantity}</td>
                <td>₹{order.totalAmmout}</td>
                <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                <td>{order.user?.userId}</td>
                <td>{order.user?.userName}</td>
                <td>{order.user?.userEmail}</td>
                <td>{order.user?.userAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    background: 'linear-gradient(to right, #f9fbe7, #e8f5e9)',
    minHeight: '100vh',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#2e7d32',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
};

export default ManageOrders;