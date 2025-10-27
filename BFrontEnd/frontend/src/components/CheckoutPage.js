import React, { useState } from 'react';
import AddressForm from './AddressForm';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const [addresses, setAddresses] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('');

  const handlePlaceOrder = () => {
    if (addresses.length === 0) {
      alert('Please add a shipping address');
      return;
    }
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }
    alert(`Order placed with ${selectedPayment}`);
  };

  return (
    <div className="checkout-container">
      <div className="summary-card">
        <h2>Product Summary</h2>
        <h3>WishCare Hair Growth Serum Concentrate</h3>
        <p><strong>Price:</strong> ₹679</p>
        <p>WishCare Hair Growth Serum Concentrate - 3% Redensyl, 4% Anagain, 2% Baicapil, Caffeine, Biotin & Rice Water - Advanced Hair Growth Serum for Hair Fall Control & Hair Growth 30ml</p>
      </div>

      <div className="form-section">
        <AddressForm addresses={addresses} setAddresses={setAddresses} />

        <div className="payment-methods">
          <h3>Select Payment Method</h3>

          <label>
            <input type="radio" value="Cash on Delivery" checked={selectedPayment === "Cash on Delivery"} onChange={(e) => setSelectedPayment(e.target.value)} />
            Cash on Delivery
          </label>
          <label>
            <input type="radio" value="UPI" checked={selectedPayment === "UPI"} onChange={(e) => setSelectedPayment(e.target.value)} />
            UPI
          </label>
          <label>
            <input type="radio" value="PhonePe" checked={selectedPayment === "PhonePe"} onChange={(e) => setSelectedPayment(e.target.value)} />
            PhonePe
          </label>
          <label>
            <input type="radio" value="GPay" checked={selectedPayment === "GPay"} onChange={(e) => setSelectedPayment(e.target.value)} />
            GPay
          </label>
          <label>
            <input type="radio" value="Debit Card" checked={selectedPayment === "Debit Card"} onChange={(e) => setSelectedPayment(e.target.value)} />
            Debit Card
          </label>
          <label>
            <input type="radio" value="Credit Card" checked={selectedPayment === "Credit Card"} onChange={(e) => setSelectedPayment(e.target.value)} />
            Credit Card
          </label>

          {/* Conditional Inputs */}
          {selectedPayment === "UPI" && (
            <input type="text" className="payment-input" placeholder="Enter UPI ID" />
          )}

          {selectedPayment === "PhonePe" && (
            <input type="text" className="payment-input" placeholder="PhonePe Linked UPI ID" />
          )}

          {selectedPayment === "GPay" && (
            <input type="text" className="payment-input" placeholder="GPay Linked UPI ID" />
          )}

          {(selectedPayment === "Debit Card" || selectedPayment === "Credit Card") && (
            <div className="card-inputs">
              <input type="text" placeholder="Card Number" />
              <input type="text" placeholder="Expiry Date (MM/YY)" />
              <input type="text" placeholder="CVV" />
            </div>
          )}
        </div>

        <button className="place-order-btn" onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
