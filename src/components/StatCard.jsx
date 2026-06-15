// src/components/StatCard.jsx
import React from 'react';

const StatCard = ({ title, value, icon, iconColor }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-content">
        <div>
          <div className="stat-card-title">{title}</div>
          <div className="stat-card-value">{value}</div>
        </div>
        <div className={`stat-card-icon ${iconColor}`}>
          <i className={`fa ${icon}`}></i>
        </div>
      </div>
    </div>
  );
};

export default StatCard;