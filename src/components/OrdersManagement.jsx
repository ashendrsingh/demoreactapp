// src/components/OrdersManagement.jsx
import React, { useState } from 'react';
import { initialOrders } from '../data/orders';
import { formatCurrency, formatDate, getStatusBadgeClass } from '../utils/helpers';

const OrdersManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredOrders = initialOrders.filter(order => 
    order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.product.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <h2>Order Management</h2>
        <p>View and track all customer orders</p>
      </div>
      
      <div className="search-input" style={{ marginBottom: '20px', position: 'relative' }}>
        <i className="fa fa-search" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}></i>
        <input
          type="text"
          placeholder="Search by customer or product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ paddingLeft: '36px', width: '300px', padding: '10px 12px 10px 36px', border: '1px solid #d1d5db', borderRadius: '8px' }}
        />
      </div>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.id}>
                <td><strong>{order.customer}</strong></td>
                <td>{order.product}</td>
                <td>{formatCurrency(order.amount)}</td>
                <td><span className={`badge ${getStatusBadgeClass(order.status)}`}>{order.status}</span></td>
                <td>{formatDate(order.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredOrders.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
            <i className="fa fa-inbox" style={{ fontSize: '48px' }}></i>
            <p>No orders found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersManagement;