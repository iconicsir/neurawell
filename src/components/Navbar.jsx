import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Product', path: '/product' },
    { name: 'Business Plan', path: '/business' },
    { name: 'Rewards', path: '/rewards', special: true },
    { name: 'Join Us', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const whatsappLink = "https://wa.me/917974032006?text=Hi%20Rajendra%20ji%2C%20I%27m%20interested%20in%20Nurawell";

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <Link to="/" className="navbar-brand">
            <div className="brand-logo">
              <Leaf size={28} className="logo-icon" />
            </div>
            <div className="brand-text">
              <h1>NURAWELL</h1>
              <span>LIVE WELL</span>
            </div>
          </Link>

          <nav className="navbar-links desktop-only">
            {links.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`nav-link ${link.special ? 'nav-link-special' : ''} ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    className="active-indicator"
                    layoutId="activeIndicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="navbar-actions desktop-only">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageCircle size={20} />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          <button className="mobile-menu-toggle mobile-only" onClick={toggleMobileMenu}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="mobile-overlay"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          >
            <div className="mobile-overlay-header">
              <Link to="/" className="navbar-brand" onClick={toggleMobileMenu}>
                <div className="brand-logo">
                  <Leaf size={28} className="logo-icon" />
                </div>
                <div className="brand-text">
                  <h1>NURAWELL</h1>
                  <span>LIVE WELL</span>
                </div>
              </Link>
              <button className="mobile-close-btn" onClick={toggleMobileMenu}>
                <X size={32} />
              </button>
            </div>

            <div className="mobile-overlay-links">
              {links.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, type: "spring", stiffness: 100 }}
                >
                  <Link 
                    to={link.path} 
                    className={`mobile-nav-link ${link.special ? 'special' : ''} ${location.pathname === link.path ? 'active' : ''}`}
                    onClick={toggleMobileMenu}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="mobile-overlay-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp-large" onClick={toggleMobileMenu}>
                <MessageCircle size={24} />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
