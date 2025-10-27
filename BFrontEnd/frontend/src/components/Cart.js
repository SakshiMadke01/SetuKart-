// components/Cart.js
import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';
import Navbar from './Navbar';
import './ViewProducts.css';

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Ensure default quantity of 1 if not set
  useEffect(() => {
    const updatedCart = cart.map(item => ({
      ...item,
      quantity: item.quantity ?? 1, // set to 1 if undefined
    }));
    setCart(updatedCart);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRemove = (indexToRemove) => {
    const updatedCart = cart.filter((_, i) => i !== indexToRemove);
    setCart(updatedCart);
  };

  const updateQuantity = (index, delta) => {
    const updatedCart = cart.map((item, i) => {
      if (i === index) {
        const newQuantity = item.quantity + delta;
        return {
          ...item,
          quantity: newQuantity > 0 ? newQuantity : 1,
        };
      }
      return item;
    });
    setCart(updatedCart);
  };

  const handleBuyAll = () => {
    navigate('/checkout', { state: { cart } });
  };

  const calculateTotalPrice = () => {
    return cart.reduce((total, item) => total + item.pprice * item.quantity, 0);
  };

  return (
    <>
      <Navbar />
      <div className="product-page">
        <h2>Your Cart</h2>
        <div className="product-grid">
          {cart.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            cart.map((p, index) => (
              <div className="product-card" key={index}>
                <div className="image-container">
                  <img src={p.imageUrl} alt={p.pname} />
                </div>
                <h3>{p.pname}</h3>
                <p className="price">₹{p.pprice * p.quantity}</p>
                <p className="description">{p.pdescription}</p>

                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(index, -1)}>-</button>
                  <span style={{ margin: '0 10px' }}>{p.quantity}</span>
                  <button onClick={() => updateQuantity(index, 1)}>+</button>
                </div>

                <div className="product-actions">
                  <button className="wishlist-btn" onClick={() => handleRemove(index)}>
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Show total and Buy All only if cart has items */}
        {cart.length > 0 && (
          <div className="cart-summary">
            <h3>Total Price: ₹{calculateTotalPrice()}</h3>
            <button className="pay-btn" onClick={handleBuyAll}>
              💳 Buy Now
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
