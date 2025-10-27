import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css';

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [details, setDetails] = useState({
    upi: '',
    cardNumber: '',
    name: '',
    expiry: '',
    cvv: '',
  });

  const navigate = useNavigate();

  useEffect(() => {
    const savedAddresses = localStorage.getItem('userAddresses');
    if (!savedAddresses || JSON.parse(savedAddresses).length === 0) {
      alert('No address found. Please add your address first.');
      navigate('/address');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (['upi', 'phonepe', 'gpay'].includes(paymentMethod)) {
      if (!details.upi.trim()) {
        alert('Please enter your UPI ID.');
        return;
      }
    }

    if (['debit', 'credit'].includes(paymentMethod)) {
      const { cardNumber, name, expiry, cvv } = details;
      if (!cardNumber.trim() || !name.trim() || !expiry.trim() || !cvv.trim()) {
        alert('Please fill in all card details.');
        return;
      }
    }

    alert(`✅ Payment successful via ${paymentMethod.toUpperCase()}`);
    navigate('/'); // Redirect after success (adjust route as needed)
  };

  return (
    <div className="checkout-wrapper">
      <div className="checkout-card">
        <h2>Select Payment Method</h2>
        <div className="payment-options">
          {['cod', 'upi', 'phonepe', 'gpay', 'debit', 'credit'].map((method) => (
            <label key={method}>
              <input
                type="radio"
                value={method}
                name="payment"
                checked={paymentMethod === method}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              {method === 'cod' && 'Cash on Delivery'}
              {method === 'upi' && 'UPI'}
              {method === 'phonepe' && 'PhonePe'}
              {method === 'gpay' && 'GPay'}
              {method === 'debit' && 'Debit Card'}
              {method === 'credit' && 'Credit Card'}
            </label>
          ))}
        </div>

        <div className="payment-form">
          {['upi', 'phonepe', 'gpay'].includes(paymentMethod) && (
            <input
              className="form-input"
              type="text"
              name="upi"
              placeholder="Enter your UPI ID"
              value={details.upi}
              onChange={handleChange}
            />
          )}

          {['debit', 'credit'].includes(paymentMethod) && (
            <>
              <input
                className="form-input"
                type="text"
                name="cardNumber"
                placeholder="Card Number"
                value={details.cardNumber}
                onChange={handleChange}
              />
              <input
                className="form-input"
                type="text"
                name="name"
                placeholder="Cardholder Name"
                value={details.name}
                onChange={handleChange}
              />
              <input
                className="form-input"
                type="text"
                name="expiry"
                placeholder="Expiry (MM/YY)"
                value={details.expiry}
                onChange={handleChange}
              />
              <input
                className="form-input"
                type="password"
                name="cvv"
                placeholder="CVV"
                value={details.cvv}
                onChange={handleChange}
              />
            </>
          )}
        </div>

        <button className="place-order-btn" onClick={handlePayment}>
          Confirm Payment
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;
