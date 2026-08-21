import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Phone, MapPin, Shield, Award, CheckCircle, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Footer.css';

const Footer = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const whatsappLink = "https://wa.me/917974032006?text=Hi%20Rajendra%20ji%2C%20I%27m%20interested%20in%20Nurawell";

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div 
          className="footer-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Column 1: Brand */}
          <motion.div className="footer-col" variants={itemVariants}>
            <div className="footer-brand">
              <div className="brand-logo">
                <Leaf size={24} className="logo-icon" />
              </div>
              <div className="brand-text">
                <h2>NURAWELL</h2>
              </div>
            </div>
            <p className="footer-description">
              Empowering lives through premium wellness products and a rewarding business opportunity. Live well, dream big.
            </p>
            <div className="company-registration">
              <Shield size={16} />
              <span>Registered Company (ROC Bangalore)</span>
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div className="footer-col" variants={itemVariants}>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/business">Business Plan</Link></li>
              <li><Link to="/rewards">Rewards & Recognition</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </motion.div>

          {/* Column 3: Contact */}
          <motion.div className="footer-col" variants={itemVariants}>
            <h3 className="footer-heading">Contact Us</h3>
            <ul className="footer-contact-list">
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+91 79740 32006</span>
              </li>
              <li>
                <MessageCircle size={18} className="contact-icon whatsapp-icon" />
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </li>
              <li className="location-item">
                <MapPin size={18} className="contact-icon" />
                <span>
                  Nurawell Wellness Pvt Ltd<br/>
                  Bangalore, Karnataka<br/>
                  India
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Column 4: Trust Badges */}
          <motion.div className="footer-col" variants={itemVariants}>
            <h3 className="footer-heading">Certifications</h3>
            <div className="trust-badges">
              <div className="trust-badge">
                <Award size={20} className="badge-icon" />
                <span>ISO 9001:2015 Certified</span>
              </div>
              <div className="trust-badge">
                <CheckCircle size={20} className="badge-icon" />
                <span>GMP Approved</span>
              </div>
              <div className="trust-badge">
                <Shield size={20} className="badge-icon" />
                <span>Govt. Registered</span>
              </div>
              <div className="trust-badge">
                <CheckCircle size={20} className="badge-icon" />
                <span>GST Compliant</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="copyright">
            &copy; 2026 Nurawell Wellness Pvt Ltd. All rights reserved.
          </div>
          <div className="disclaimer">
            Income Disclaimer: Earnings are based on individual effort and sales volume. We do not guarantee specific income levels.
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
