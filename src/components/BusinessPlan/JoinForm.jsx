import React, { useState } from 'react';
import './JoinForm.css';

export default function JoinForm() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    aadhar: '',
    pan: '',
    bankHolder: '',
    bankNumber: '',
    ifsc: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const message = `*New Joining Request (Nurawell)*\n\n` +
      `*Personal Details:*\n` +
      `Name: ${formData.name}\n` +
      `Mobile: ${formData.mobile}\n` +
      `Email: ${formData.email}\n` +
      `Address: ${formData.address}\n\n` +
      `*KYC Details:*\n` +
      `Aadhar: ${formData.aadhar}\n` +
      `PAN: ${formData.pan}\n\n` +
      `*Bank Details:*\n` +
      `Account Holder: ${formData.bankHolder}\n` +
      `Account Number: ${formData.bankNumber}\n` +
      `IFSC: ${formData.ifsc}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919691396236?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="join-form-section">
      <div className="join-form-container">
        <div className="join-form-header">
          <h2>Ready to Start Your Journey?</h2>
          <p>Fill out this form to submit your KYC details and get instantly registered with Nurawell.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="join-form">
          <div className="form-group full-width">
            <label>Full Name *</label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number *</label>
              <input type="tel" name="mobile" required value={formData.mobile} onChange={handleChange} placeholder="10-digit mobile number" />
            </div>
            
            <div className="form-group">
              <label>Email ID *</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Your email address" />
            </div>
          </div>
          
          <div className="form-group full-width">
            <label>Address *</label>
            <textarea name="address" required value={formData.address} onChange={handleChange} rows="3" placeholder="Enter your full residential address"></textarea>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Aadhar Number *</label>
              <input type="text" name="aadhar" required value={formData.aadhar} onChange={handleChange} placeholder="12-digit Aadhar number" />
            </div>
            
            <div className="form-group">
              <label>PAN Number *</label>
              <input type="text" name="pan" required value={formData.pan} onChange={handleChange} placeholder="Your PAN number" />
            </div>
          </div>
          
          <h3 className="form-section-title">Bank Details</h3>
          
          <div className="form-group full-width">
            <label>Account Holder Name *</label>
            <input type="text" name="bankHolder" required value={formData.bankHolder} onChange={handleChange} placeholder="Name exactly as it appears on your bank account" />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Bank Account Number *</label>
              <input type="text" name="bankNumber" required value={formData.bankNumber} onChange={handleChange} placeholder="Your account number" />
            </div>
            
            <div className="form-group">
              <label>IFSC Code *</label>
              <input type="text" name="ifsc" required value={formData.ifsc} onChange={handleChange} placeholder="Bank branch IFSC code" />
            </div>
          </div>
          
          <button type="submit" className="submit-form-btn">
            <span>Send Details via WhatsApp</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382C17.153 14.217 15.584 13.443 15.292 13.336C15 13.23 14.788 13.177 14.576 13.496C14.364 13.815 13.753 14.532 13.567 14.744C13.381 14.957 13.195 14.983 12.876 14.824C12.557 14.664 11.528 14.329 10.306 13.235C9.355 12.385 8.715 11.341 8.529 11.022C8.343 10.703 8.509 10.531 8.669 10.372C8.813 10.229 8.988 10.006 9.148 9.82C9.307 9.634 9.36 9.501 9.467 9.289C9.573 9.076 9.52 8.89 9.44 8.73C9.36 8.571 8.723 6.977 8.457 6.339C8.198 5.719 7.935 5.803 7.749 5.794C7.579 5.785 7.367 5.785 7.154 5.785C6.942 5.785 6.597 5.864 6.305 6.183C6.013 6.502 5.216 7.245 5.216 8.759C5.216 10.273 6.331 11.733 6.491 11.946C6.65 12.158 8.636 15.353 11.777 16.636C12.525 16.943 13.111 17.126 13.57 17.262C14.321 17.5 15.006 17.466 15.549 17.382C16.155 17.288 17.472 16.58 17.738 15.809C18.004 15.039 18.004 14.382 17.924 14.249C17.844 14.116 17.632 14.037 17.313 13.877L17.472 14.382Z" fill="currentColor"/>
              <path d="M12.002 2C6.478 2 1.996 6.481 1.996 12.004C1.996 13.766 2.453 15.428 3.255 16.863L2 21.439L6.685 20.211C8.077 20.938 9.684 21.342 11.995 21.342H12.002C17.525 21.342 22.007 16.86 22.007 11.338C22.007 5.816 17.525 2 12.002 2ZM12.002 19.718V19.718C9.914 19.718 7.94 19.157 6.262 18.16L5.863 17.923L3.109 18.646L3.847 15.96L3.587 15.546C2.479 13.784 1.895 11.714 1.895 9.566C1.895 4.966 5.641 1.219 10.241 1.219C14.841 1.219 18.587 4.966 18.587 9.566C18.587 14.166 14.841 17.912 10.241 17.912H12.002V19.718Z" fill="currentColor"/>
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
}
