import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import './ViewProducts.css';
import Navbar from './Navbar';
import { CartContext } from './CartContext';
import { useNavigate, useLocation } from 'react-router-dom';

const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { addToCart, addToWishlist } = useContext(CartContext);
  const [popup, setPopup] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch all products
  useEffect(() => {
    axios.get('http://localhost:8080/api/products')
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data); // Initially show all
      })
      .catch(err => console.error(err));
  }, []);

  // Update filtered products based on search query
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const search = queryParams.get('search')?.toLowerCase() || '';

    if (search && products.length > 0) {
      const filtered = products.filter((p) =>
        p.pname.toLowerCase().includes(search) ||
        p.pdescription.toLowerCase().includes(search)
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [location.search, products]);

  const showPopup = (message, redirectPath) => {
    setPopup({ message, redirectPath });
    setTimeout(() => {
      setPopup(null);
    }, 3000);
  };

  return (
    <>
      <Navbar />
      <div className="product-page">
        {popup && (
          <div className="popup">
            <p>{popup.message}</p>
            <button onClick={() => navigate(popup.redirectPath)}>View</button>
          </div>
        )}

        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <p>No matching products found.</p>
          ) : (
            filteredProducts.map((p) => (
              <div className="product-card" key={p.pid}>
                <div className="image-container">
                  <img src={p.imageUrl} alt={p.pname} />
                </div>
                <h3>{p.pname}</h3>
                <p className="price">₹{p.pprice}</p>
                <p className="description">{p.pdescription}</p>
                <div className="product-actions">
                  <button
                    className="cart-btn"
                    onClick={() => {
                      addToCart(p);
                      showPopup('Product added to Cart!', '/cart');
                    }}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className="wishlist-btn"
                    onClick={() => {
                      addToWishlist(p);
                      showPopup('Product added to Wishlist!', '/wishlist');
                    }}
                  >
                    ❤️ Wishlist
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default ViewProducts;
