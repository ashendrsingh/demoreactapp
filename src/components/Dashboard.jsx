// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import StatCard from './StatCard';
import { initialOrders } from '../data/orders';
import { formatCurrency } from '../utils/helpers';

const Dashboard = () => {
  const [totalSales, setTotalSales] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const sales = initialOrders.reduce((sum, order) => sum + order.amount, 0);
    setTotalSales(sales);
    setRecentOrders(initialOrders.slice(0, 3));
  }, []);
  
  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Welcome </p>
      </div>
      
      <div className="stats-grid">
        <StatCard 
          title="Total Orders" 
          value={initialOrders.length} 
          icon="fa-shopping-cart" 
          iconColor="icon-blue"
        />
        <StatCard 
          title="Total Revenue" 
          value={formatCurrency(totalSales)} 
          icon="fa-dollar" 
          iconColor="icon-green"
        />
        <StatCard 
          title="Average Order" 
          value={formatCurrency(totalSales / initialOrders.length)} 
          icon="fa-chart-line" 
          iconColor="icon-purple"
        />
      </div>
      
      <div className="card">
        <h3 style={{ marginBottom: '16px' }}>Recent Orders</h3>
        {recentOrders.map(order => (
          <div key={order.id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            padding: '12px 0',
            borderBottom: '1px solid #e5e7eb'
          }}>
            <div>
              <strong>{order.customer}</strong> ordered <span style={{ color: '#6b7280' }}>{order.product}</span>
            </div>
            <strong>{formatCurrency(order.amount)}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;