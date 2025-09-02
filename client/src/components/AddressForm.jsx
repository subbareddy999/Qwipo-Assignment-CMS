import React, { useState, useEffect } from 'react';
import './CustomerForm.css';
const AddressForm = ({ onSubmit, onCancel, initialData = {} }) => {
  const [address, setAddress] = useState({
    address_details: '',
    city: '',
    state: '',
    pin_code: '',
  });

  useEffect(() => {
    if (initialData) {
      setAddress(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(address);
  };

  return (
    <form onSubmit={handleSubmit} className="customer-form address-form">
      <div className="form-group">
        <label>Address Details</label>
        <input type="text" name="address_details" value={address.address_details || ''} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>City</label>
        <input type="text" name="city" value={address.city || ''} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>State</label>
        <input type="text" name="state" value={address.state || ''} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Pin Code</label>
        <input type="text" name="pin_code" value={address.pin_code || ''} onChange={handleChange} required />
      </div>
      <div className="form-actions">
        <button type="submit" className="submit-btn">Save Address</button>
        <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
      </div>
    </form>
  );
};
export default AddressForm;
