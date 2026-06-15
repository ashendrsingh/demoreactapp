// src/components/FormDemo.jsx
import React, { useState } from 'react';

const FormDemo = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: 'Frontend Developer',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setFormData({ fullName: '', email: '', role: 'Frontend Developer', message: '' });
      setErrors({});
      setTimeout(() => setSubmitted(false), 3000);
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Candidate Application Form</h2>
        <p>Demonstrates form validation and state management</p>
      </div>
      
      {submitted && (
        <div className="alert alert-success">
          <i className="fa fa-check-circle"></i>
          <span>Application submitted successfully!</span>
        </div>
      )}
      
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name <span style={{ color: '#ef4444' }}>*</span></label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={errors.fullName ? 'error' : ''}
            />
            {errors.fullName && <div className="error-text">{errors.fullName}</div>}
          </div>
          
          <div className="form-group">
            <label>Email <span style={{ color: '#ef4444' }}>*</span></label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>
          
          <div className="form-group">
            <label>Position</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option>Frontend Developer</option>
              <option>React Engineer</option>
              <option>Full Stack Developer</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Why are you a great fit? <span style={{ color: '#ef4444' }}>*</span></label>
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? 'error' : ''}
            ></textarea>
            {errors.message && <div className="error-text">{errors.message}</div>}
          </div>
          
          <button type="submit" className="btn btn-primary">
            <i className="fa fa-paper-plane"></i> Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormDemo;