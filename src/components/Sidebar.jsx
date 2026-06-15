// src/components/Sidebar.jsx
import React from 'react';

const Sidebar = ({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "fa-dashboard" },
    { id: "orders", label: "Orders", icon: "fa-shopping-cart" },
    { id: "form", label: "Form Demo", icon: "fa-edit" },
    { id: "analytics", label: "Analytics", icon: "fa-line-chart" }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <i className="fa fa-code"></i>
            <span>Demo</span>          </div>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <i className={`fa ${item.icon}`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        

      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setIsMobileOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998
          }}
        >
          <div className="sidebar" style={{ transform: 'translateX(0)' }}>
            {/* Same sidebar content */}
            <div className="sidebar-header">
              <div className="sidebar-logo">
                <i className="fa fa-code"></i>
                <span>React<span>Demo</span></span>
              </div>
              <div className="sidebar-subtitle">Interview Ready</div>
            </div>
            
            <nav className="sidebar-nav">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  className={`sidebar-nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileOpen(false);
                  }}
                >
                  <i className={`fa ${item.icon}`}></i>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
            

          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;