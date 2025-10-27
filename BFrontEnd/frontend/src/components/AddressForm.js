// components/AddressForm.js
import React, { useState } from 'react';
import './CheckoutPage.css';

const AddressForm = ({ addresses, setAddresses }) => {
  const [formData, setFormData] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAdd = () => {
    const { name, street, city, state, pincode, phone } = formData;
    if (!name || !street || !city || !state || !pincode || !phone) {
      alert('Please fill all fields');
      return;
    }

    setAddresses([...addresses, formData]);
    setFormData({ name: '', street: '', city: '', state: '', pincode: '', phone: '' });
  };

  const handleRemove = (index) => {
    const updated = [...addresses];
    updated.splice(index, 1);
    setAddresses(updated);
  };

  return (
    <div>
      <h3>Enter Shipping Address</h3>
      <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
      <input name="street" placeholder="Street" value={formData.street} onChange={handleChange} />
      <input name="city" placeholder="City" value={formData.city} onChange={handleChange} />
      <input name="state" placeholder="State" value={formData.state} onChange={handleChange} />
      <input name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
      <button onClick={handleAdd}>Add Address</button>

      <h4>Saved Addresses</h4>
      {addresses.map((addr, index) => (
        <div key={index} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
          <p>{addr.name}, {addr.street}, {addr.city}, {addr.state} - {addr.pincode}</p>
          <p>📞 {addr.phone}</p>
          <button onClick={() => handleRemove(index)}>Remove</button>
        </div>
      ))}
    </div>
  );
};

export default AddressForm;
