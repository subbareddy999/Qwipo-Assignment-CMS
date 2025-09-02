import React, { useState } from 'react';
import './CustomerForm.css';

const CustomerForm = ({ onSubmit, initialData = { first_name: '', last_name: '', phone_number: '' } }) => {
  const [customer, setCustomer] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(customer);
  };

  return (
    <form onSubmit={handleSubmit} className="customer-form">
      <div className="form-group">
        <label htmlFor="first_name">First Name</label>
        <input
          type="text"
          id="first_name"
          name="first_name"
          value={customer.first_name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="last_name">Last Name</label>
        <input
          type="text"
          id="last_name"
          name="last_name"
          value={customer.last_name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="phone_number">Phone Number</label>
        <input
          type="tel"
          id="phone_number"
          name="phone_number"
          value={customer.phone_number}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="submit-btn">Save Customer</button>
    </form>
  );
};

export default CustomerForm;
