// src/components/Insights.jsx
import React, { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';

const Insights = () => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      
      chartInstance.current = new Chart(chartRef.current, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          datasets: [{
            label: 'Orders',
            data: [12, 19, 15, 17, 24, 18],
            backgroundColor: '#3b82f6',
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top' }
          }
        }
      });
    }
    
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div>
      <div className="page-header">
        <h2>Analytics Dashboard</h2>
        <p>Weekly order trends and performance insights</p>
      </div>
      
      <div className="chart-container">
        <div className="chart-wrapper">
          <canvas ref={chartRef}></canvas>
        </div>
        
        <div className="insights-grid">
          <div className="insight-card blue">
            <div className="insight-label">GROWTH</div>
            <div className="insight-value">+24%</div>
            <div style={{ fontSize: '12px', color: '#10b981' }}>vs last week</div>
          </div>
          <div className="insight-card purple">
            <div className="insight-label">TOP PRODUCT</div>
            <div className="insight-value" style={{ fontSize: '18px' }}>Wireless Headphones</div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Best selling</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;