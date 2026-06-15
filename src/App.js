// src/App.js
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import OrdersManagement from './components/OrdersManagement';
import FormDemo from './components/FormDemo';
import Insights from './components/Insights';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'orders': return <OrdersManagement />;
      case 'form': return <FormDemo />;
      case 'analytics': return <Insights />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <div className="main-content">
        {/* Mobile Header */}
        <div className="mobile-header">
          <button className="mobile-menu-btn" onClick={() => setIsMobileOpen(true)}>
            <i className="fa fa-bars"></i>
          </button>
          <div>
            <i className="fa fa-code" style={{ color: '#3b82f6' }}></i>
            <span style={{ fontWeight: 'bold', marginLeft: '8px' }}>React Interview</span>
          </div>
          <div style={{ width: '24px' }}></div>
        </div>
        
        {renderContent()}
        

      </div>
    </div>
  );
}

export default App;