import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Send } from 'lucide-react';
import './LeadForm.css';

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    city: '',
    interest: 'Product Only'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `*New Inquiry (Nurawell)*\n\nName: ${formData.name}\nMobile: ${formData.mobile}\nCity: ${formData.city}\nInterest: ${formData.interest}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917974032006?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setIsSubmitted(true);
  };

  return (
    <div className="lead-form-container">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form 
            key="form"
            className="lead-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder="Your full name" 
                required 
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number</label>
              <input 
                type="tel" 
                id="mobile" 
                name="mobile" 
                placeholder="10-digit mobile number" 
                required 
                pattern="[0-9]{10}"
                value={formData.mobile}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input 
                type="text" 
                id="city" 
                name="city" 
                placeholder="Your city" 
                required 
                value={formData.city}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="interest">Interested In</label>
              <select 
                id="interest" 
                name="interest" 
                required 
                value={formData.interest}
                onChange={handleChange}
              >
                <option value="Product Only">Product Only</option>
                <option value="Business Opportunity">Business Opportunity</option>
                <option value="Both Product & Business">Both Product & Business</option>
              </select>
            </div>
            <button type="submit" className="submit-btn">
              <span>Send Inquiry</span>
              <Send size={18} />
            </button>
          </motion.form>
        ) : (
          <motion.div 
            key="success"
            className="success-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
            <CheckCircle size={64} className="success-icon" />
            <h3>Details sent!</h3>
            <p>Rajendra ji will connect with you shortly.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LeadForm;
