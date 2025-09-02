import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import CustomerListPage from './pages/CustomerListPage';
import CustomerCreatePage from './pages/CustomerCreatePage';
import CustomerEditPage from './pages/CustomerEditPage';
import CustomerDetailPage from './pages/CustomerDetailPage';
import Notification from './components/Notification';

function App() {
  const [notification, setNotification] = useState({ message: '', type: '' });

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: '', type: '' });
    }, 5000);
  };

  const contextValue = { showNotification };

  return (
    <div>
      <Notification
        message={notification.message}
        type={notification.type}
        onDismiss={() => setNotification({ message: '', type: '' })}
      />
      <Routes>
        <Route path="/" element={<CustomerListPage showNotification={showNotification} />} />
        <Route path="/customers/new" element={<CustomerCreatePage showNotification={showNotification} />} />
        <Route path="/customers/:id/edit" element={<CustomerEditPage showNotification={showNotification} />} />
        <Route path="/customers/:id" element={<CustomerDetailPage showNotification={showNotification} />} />
      </Routes>
    </div>
  );
}

export default App;
