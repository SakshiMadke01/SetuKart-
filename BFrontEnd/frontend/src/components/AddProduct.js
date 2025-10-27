import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const [product, setProduct] = useState({
    pid: '',
    pname: '',
    pprice: '',
    pdescription: '',
    imageUrl: '',
    pcategory: ''
  });

  const [message, setMessage] = useState('');
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/products', product);
      setMessage('Product added successfully!');
      setTimeout(() => navigate('/manage-products'), 1500);
    } catch (err) {
      console.error(err);
      setMessage('Failed to add product.');
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Add New Product</h2>
      {message && (
        <p style={{ 
          color: message.includes('success') ? 'green' : 'red',
          fontWeight: 'bold',
          marginBottom: '10px'
        }}>
          {message}
        </p>
      )}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          name="pid"
          placeholder="Product ID"
          value={product.pid}
          onChange={handleChange}
          required
        />
        <input
          style={styles.input}
          name="pname"
          placeholder="Product Name"
          value={product.pname}
          onChange={handleChange}
          required
        />
        <input
          style={styles.input}
          type="number"
          name="pprice"
          placeholder="Product Price"
          value={product.pprice}
          onChange={handleChange}
          required
        />
        <textarea
          style={styles.textarea}
          name="pdescription"
          placeholder="Product Description"
          value={product.pdescription}
          onChange={handleChange}
          required
        />
        <input
          style={styles.input}
          name="imageUrl"
          placeholder="Image URL"
          value={product.imageUrl}
          onChange={handleChange}
          required
        />
        <input
          style={styles.input}
          name="pcategory"
          placeholder="Product Category"
          value={product.pcategory}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          style={{
            ...styles.button,
            backgroundColor: hover ? '#256428' : 'rgba(10, 95, 48, 1)'
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '30px',
    border: '1px solid #ccc',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    backgroundColor: '#f9f9f9',
    fontFamily: 'Arial, sans-serif'
  },
  heading: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '15px'
  },
  input: {
    width: '100%',
    maxWidth: '500px',
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #aaa',
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  textarea: {
    width: '100%',
    maxWidth: '500px',
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #aaa',
    borderRadius: '8px',
    outline: 'none',
    height: '100px',
    resize: 'none',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    maxWidth: '500px',
    padding: '12px',
    color: 'white',
    fontSize: '16px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    boxSizing: 'border-box'
  }
};

export default AddProduct;
