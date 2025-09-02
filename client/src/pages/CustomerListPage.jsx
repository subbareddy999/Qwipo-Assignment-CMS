import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './CustomerListPage.css';

const CustomerListPage = ({ showNotification }) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({});
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [order, setOrder] = useState('ASC');

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        search,
        sortBy,
        order,
        limit: 10
      });
      const response = await axios.get(`http://localhost:5000/api/customers?${params.toString()}`);
      setCustomers(response.data.data);
      setMeta(response.data.meta);
    } catch (err) {
      showNotification('Failed to fetch customers.', 'error');
    } finally {
      setLoading(false);
    }
  }, [page, search, sortBy, order, showNotification]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
        fetchCustomers();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchCustomers]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await axios.delete(`http://localhost:5000/api/customers/${id}`);
        showNotification('Customer deleted successfully!');
        fetchCustomers();
      } catch (error) {
        showNotification('Failed to delete customer.', 'error');
      }
    }
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setOrder(order === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(column);
      setOrder('ASC');
    }
  };

  return (
    <div className="customer-list-container">
      <div className="header-actions">
        <h2>Customers</h2>
        <Link to="/customers/new" className="add-btn">Add New Customer</Link>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => {setSearch(e.target.value); setPage(1);}}
          className="search-input"
        />
      </div>

      <div className="table-responsive">
        <table className="customer-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('id')}>ID {sortBy === 'id' && (order === 'ASC' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('first_name')}>First Name {sortBy === 'first_name' && (order === 'ASC' ? '▲' : '▼')}</th>
              <th onClick={() => handleSort('last_name')}>Last Name {sortBy === 'last_name' && (order === 'ASC' ? '▲' : '▼')}</th>
              <th>Phone Number</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5">Loading...</td></tr>
            ) : customers.length > 0 ? (
              customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td><Link to={`/customers/${customer.id}`} className="customer-link">{customer.first_name}</Link></td>
                  <td>{customer.last_name}</td>
                  <td>{customer.phone_number}</td>
                  <td className="action-buttons">
                    <Link to={`/customers/${customer.id}/edit`}><button className="edit-btn">Edit</button></Link>
                    <button onClick={() => handleDelete(customer.id)} className="delete-btn">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="5">No customers found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {!loading && meta.totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Previous</button>
          <span>Page {meta.currentPage} of {meta.totalPages}</span>
          <button onClick={() => setPage(p => Math.min(meta.totalPages, p + 1))} disabled={page === meta.totalPages}>Next</button>
        </div>
      )}
    </div>
  );
};

export default CustomerListPage;
