import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CustomerForm from '../components/CustomerForm';

const CustomerEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/customers/${id}`);
        setCustomer(response.data.data);
      } catch (error) {
        console.error('Failed to fetch customer data', error);
        alert('Could not load customer data.');
      }
    };
    fetchCustomer();
  }, [id]);

  const handleUpdateCustomer = async (customerData) => {
    try {
      await axios.put(`http://localhost:5000/api/customers/${id}`, customerData);
      navigate('/');
    } catch (error) {
      console.error('Failed to update customer', error);
      alert('Failed to update customer.');
    }
  };

  if (!customer) return <p>Loading...</p>;

  return (
    <div className="form-container">
      <h2>Edit Customer</h2>
      <CustomerForm onSubmit={handleUpdateCustomer} initialData={customer} />
    </div>
  );
};

export default CustomerEditPage;
