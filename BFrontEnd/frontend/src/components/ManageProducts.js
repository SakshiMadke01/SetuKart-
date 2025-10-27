// src/components/ManageProducts.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const fetchProducts = () => {
    axios.get('http://localhost:8080/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8080/api/products/${id}`)
      .then(() => fetchProducts())
      .catch(err => console.error(err));
  };

  const handleEdit = (product) => {
    setEditProduct(product);
  };

  const handleUpdate = () => {
    axios.put(`http://localhost:8080/api/products/${editProduct.pid}`, editProduct)
      .then(() => {
        setEditProduct(null);
        fetchProducts();
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Manage Products</h2>

      {editProduct && (
        <div style={styles.editBox}>
          <h3>Edit Product</h3>
          <input
            type="text"
            placeholder="Product Name"
            value={editProduct.pname}
            onChange={e => setEditProduct({ ...editProduct, pname: e.target.value })}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Product Price"
            value={editProduct.pprice}
            onChange={e => setEditProduct({ ...editProduct, pprice: e.target.value })}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Product Description"
            value={editProduct.pdescription}
            onChange={e => setEditProduct({ ...editProduct, pdescription: e.target.value })}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Image URL"
            value={editProduct.imageUrl}
            onChange={e => setEditProduct({ ...editProduct, imageUrl: e.target.value })}
            style={styles.input}
          />
          <div style={styles.btnGroup}>
            <button onClick={handleUpdate} style={styles.updateBtn}>Update</button>
            <button onClick={() => setEditProduct(null)} style={styles.cancelBtn}>Cancel</button>
          </div>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr style={styles.tableHeader}>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.pid} style={styles.tableRow}>
              <td>{p.pid}</td>
              <td>{p.pname}</td>
              <td>{p.pprice}</td>
              <td>{p.pdescription}</td>
              <td><img src={p.imageUrl} alt={p.pname} style={styles.image} /></td>
              <td>
                <button onClick={() => handleEdit(p)} style={styles.actionBtn}>Edit</button>
                <button onClick={() => handleDelete(p.pid)} style={styles.deleteBtn}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    background: '#f7f9fc',
    minHeight: '100vh'
  },
  heading: {
    textAlign: 'center',
    color: '#34495e',
    marginBottom: '30px'
  },
  editBox: {
    background: 'linear-gradient(to right, #e0f7fa, #ffffff)',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
    maxWidth: '600px',
    margin: '30px auto',
    border: '1px solid #b2ebf2',
    transition: 'all 0.3s ease-in-out',
  },
  input: {
    width: '100%',
    padding: '14px 12px',
    margin: '12px 0',
    borderRadius: '10px',
    border: '1px solid #ccc',
    fontSize: '16px',
    outline: 'none'
  },
  btnGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px'
  },
  updateBtn: {
    backgroundColor: '#26a69a',
    color: '#fff',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'background 0.3s ease',
  },
  cancelBtn: {
    backgroundColor: '#b0bec5',
    color: '#fff',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'background 0.3s ease',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  tableHeader: {
    backgroundColor: '#26a69a',
    color: '#fff',
    textAlign: 'left'
  },
  tableRow: {
    borderBottom: '1px solid #ddd',
    transition: 'background 0.2s',
  },
  image: {
    height: '50px',
    borderRadius: '8px'
  },
  actionBtn: {
    backgroundColor: '#3498db',
    color: '#fff',
    padding: '6px 14px',
    marginRight: '8px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    padding: '6px 14px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  }
};

export default ManageProducts;
