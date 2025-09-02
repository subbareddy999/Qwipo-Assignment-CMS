import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import CustomerForm from '../components/CustomerForm';

const CustomerCreatePage = () => {
  const navigate = useNavigate();

  const handleCreateCustomer = async (customerData) => {
    try {
      await axios.post('http://localhost:5000/api/customers', customerData);
      navigate('/'); 
    } catch (error) {
      console.error('Failed to create customer', error);
      alert('Failed to create customer. Check the console for details.');
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Customer</h2>
      <CustomerForm onSubmit={handleCreateCustomer} />
    </div>
  );
};

export default CustomerCreatePage;
