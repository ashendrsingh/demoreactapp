// src/utils/helpers.js

export const formatCurrency = (amount) => {
  return `$${amount.toFixed(2)}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
};

export const getStatusBadgeClass = (status) => {
  const statusMap = {
    'Completed': 'badge-completed',
    'Shipped': 'badge-shipped',
    'Processing': 'badge-processing',
    'Pending': 'badge-pending'
  };
  return statusMap[status] || 'badge-pending';
};