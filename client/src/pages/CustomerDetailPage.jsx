import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import AddressForm from '../components/AddressForm';
import './CustomerDetailPage.css';

const CustomerDetailPage = ({ showNotification }) => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/customers/${id}`);
      setCustomer(response.data.data);
    } catch (error) {
      showNotification('Failed to fetch customer details.', 'error');
    }
  }, [id, showNotification]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDeleteAddress = async (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await axios.delete(`http://localhost:5000/api/addresses/${addressId}`);
        showNotification('Address deleted successfully!');
        fetchData();
      } catch (error) {
        showNotification('Failed to delete address.', 'error');
      }
    }
  };

  const handleFormSubmit = async (addressData) => {
    const payload = { ...addressData, customer_id: id };
    try {
      if (editingAddress && editingAddress.id) {
        await axios.put(`http://localhost:5000/api/addresses/${editingAddress.id}`, payload);
        showNotification('Address updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/addresses', payload);
        showNotification('Address created successfully!');
      }
      setShowForm(false);
      setEditingAddress(null);
      fetchData();
    } catch (error) {
      showNotification('Failed to save address.', 'error');
    }
  };

  if (!customer) return <p>Loading...</p>;

  return (
    <div className="detail-container">
      <Link to="/" className="back-link">&larr; Back to Customer List</Link>
      <div className="customer-header">
        <h1>{customer.first_name} {customer.last_name}</h1>
        <p>Phone: {customer.phone_number}</p>
        {customer.addresses && customer.addresses.length === 1 && (
          <p className="single-address-flag">This customer has only one address.</p>
        )}
      </div>

      <div className="addresses-section">
        <div className="header-actions">
          <h2>Addresses</h2>
          {!showForm && <button onClick={() => { setEditingAddress(null); setShowForm(true); }} className="add-btn">Add New Address</button>}
        </div>

        {showForm && (
          <AddressForm
            onSubmit={handleFormSubmit}
            onCancel={() => { setShowForm(false); setEditingAddress(null); }}
            initialData={editingAddress}
          />
        )}

        {customer.addresses.length > 0 ? (
          customer.addresses.map(addr => (
            <div key={addr.id} className="address-card">
              <p>{addr.address_details}</p>
              <p>{addr.city}, {addr.state} - {addr.pin_code}</p>
              <div className="address-actions">
                <button onClick={() => { setEditingAddress(addr); setShowForm(true); }} className="edit-btn">Edit</button>
                <button onClick={() => handleDeleteAddress(addr.id)} className="delete-btn">Delete</button>
              </div>
            </div>
          ))
        ) : (
          <p>No addresses found for this customer.</p>
        )}
      </div>
    </div>
  );
};
export default CustomerDetailPage;
