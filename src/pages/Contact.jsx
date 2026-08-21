import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, FileCheck, TrendingUp, ChevronDown, User, MessageCircle, Phone } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/ui/AnimatedComponents';
import LeadForm from '../components/LeadForm';
import './Contact.css';

const faqs = [
  {
    question: 'Is Nurawell a legitimate company?',
    answer: 'Yes, Nurawell Wellness Pvt Ltd is registered under ROC Bangalore, Karnataka. The company holds valid GST, TAN, and incorporation certificates...'
  },
  {
    question: 'What is BV (Business Volume)?',
    answer: 'BV is the Business Volume assigned to each product. It is the base number used to calculate your binary matching, referral, and team bonuses...'
  },
  {
    question: 'How and when do I get paid?',
    answer: 'Payouts are processed weekly. The billing cycle closes every Friday at 11:59 PM, and calculated earnings are deposited directly to your bank account every Monday via NEFT/IMPS. A standard 2% TDS is deducted.'
  },
  {
    question: 'Can I just buy the product without joining?',
    answer: 'Absolutely! You can purchase the Vitamin D3 + K2-7 Oral Spray at MRP ₹1,100 without becoming a distributor. Contact Rajendra ji on WhatsApp to place a retail order.'
  },
  {
    question: 'What if I start small and want to upgrade later?',
    answer: 'You have a 60-day window from your activation date to upgrade from Personal to Plus or Premium pack, unlocking higher weekly earning caps.'
  }
];

const Contact = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="contact-page">
      {/* Section 1 — Page Hero */}
      <section className="contact-hero">
        <AnimatedSection>
          <h1>Start Your Journey Today</h1>
          <p>Join thousands building their health empire with Nurawell</p>
        </AnimatedSection>
      </section>

      {/* Section 2 — How to Join */}
      <section className="how-to-join">
        <AnimatedSection>
          <div className="section-header">
            <h2>How to Get Started</h2>
          </div>
          <StaggerContainer className="steps-container">
            <StaggerItem className="step-card">
              <div className="step-circle">1</div>
              <div className="step-icon">
                <Package size={32} />
              </div>
              <h3>Choose Your Pack</h3>
              <p>Select from Personal (₹3,300), Plus (₹6,600), or Premium (₹9,900) pack</p>
            </StaggerItem>
            
            <StaggerItem className="step-connector">
              <div className="dotted-line"></div>
            </StaggerItem>

            <StaggerItem className="step-card">
              <div className="step-circle">2</div>
              <div className="step-icon">
                <FileCheck size={32} />
              </div>
              <h3>Complete KYC</h3>
              <p>Submit basic identity documents for verification</p>
            </StaggerItem>

            <StaggerItem className="step-connector">
              <div className="dotted-line"></div>
            </StaggerItem>

            <StaggerItem className="step-card">
              <div className="step-circle">3</div>
              <div className="step-icon">
                <TrendingUp size={32} />
              </div>
              <h3>Start Earning</h3>
              <p>Begin your 10-income journey with weekly payouts</p>
            </StaggerItem>
          </StaggerContainer>
        </AnimatedSection>
      </section>

      {/* Section 3 — LEAD CAPTURE FORM */}
      <section className="lead-capture-section">
        <AnimatedSection>
          <div className="section-header">
            <h2>Get in Touch</h2>
          </div>
          <LeadForm />
        </AnimatedSection>
      </section>

      {/* Section 4 — FAQ Accordion */}
      <section className="faq-section glass-mesh-bg">
        <AnimatedSection>
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFaq === index ? 'open' : ''}`}
              >
                <button 
                  className="faq-question" 
                  onClick={() => toggleFaq(index)}
                >
                  {faq.question}
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={20} className="faq-icon" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div 
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="faq-answer">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Section 5 — Distributor Contact Card */}
      <section className="distributor-section">
        <AnimatedSection>
          <div className="distributor-card">
            <div className="distributor-avatar">
              <User size={48} />
            </div>
            <div className="distributor-info">
              <h3>Rajendra Kumar Tiwari</h3>
              <p>Authorized Nurawell Distributor</p>
            </div>
            <div className="distributor-actions">
              <a 
                href="https://wa.me/917974032006?text=Hi%20Rajendra%20ji%2C%20I%27m%20interested%20in%20Nurawell" 
                target="_blank" 
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={20} />
                <span>Chat on WhatsApp</span>
              </a>
              <a href="tel:+917974032006" className="btn-call">
                <Phone size={20} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Contact;
