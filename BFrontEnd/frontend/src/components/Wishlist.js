import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import Navbar from './Navbar';

const Wishlist = () => {
  const { wishlist, cart, setWishlist, setCart } = useContext(CartContext);

  const handleRemove = (product) => {
    const updatedWishlist = wishlist.filter(item => item.pid !== product.pid);
    setWishlist(updatedWishlist);
  };

  const handleAddToCart = (product) => {
    const isAlreadyInCart = cart.some(item => item.pid === product.pid);
    if (!isAlreadyInCart) {
      setCart([...cart, product]);
      alert("Product added to cart");
    } else {
      alert("Product is already in cart");
    }
  };

  return (
    <>
      <Navbar />
      <div className="product-page">
        <h2>Your Wishlist</h2>
        <div className="product-grid">
          {wishlist.map((p, index) => (
            <div className="product-card" key={index}>
              <div className="image-container">
                <img src={p.imageUrl} alt={p.pname} />
              </div>
              <h3>{p.pname}</h3>
              <p className="price">₹{p.pprice}</p>
              <p className="description">{p.pdescription}</p>
              <div className="product-actions">
                <button className="cart-btn" onClick={() => handleAddToCart(p)}>🛒 Add to Cart</button>
                <button className="wishlist-btn" onClick={() => handleRemove(p)}>🗑️ Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Wishlist;
