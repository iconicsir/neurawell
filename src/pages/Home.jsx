import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Percent, GitBranch, Wallet, ChevronDown, MessageCircle,
  Building2, Shield, Award, FileCheck, FlaskConical, Gem, Users, GraduationCap,
  Heart, Bone, ArrowRight, Quote, ShieldCheck, SprayCan
} from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, GradientText } from '../components/ui/AnimatedComponents';
import './Home.css';

const WHATSAPP_NUMBER = '917974032006';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I'm interested in the Nurawell Business Opportunity. Please provide more details.")}`;

const Home = () => {
  return (
    <div className="home-page">
      {/* SECTION 1 — HERO */}
      <section className="hero-section">
        <div className="hero-glow"></div>
        <div className="container hero-container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="pre-title-pill">
              NURAWELL WELLNESS • WHERE DREAMS BECOME REALITY
            </div>
            
            <h1 className="hero-headline">
              Build Your Health <GradientText>Empire</GradientText>
            </h1>
            
            <h2 className="hero-tagline-hindi">जहाँ सपने हकीकत बनते हैं</h2>
            
            <p className="hero-subtitle">
              Join the revolution with our premium Vitamin D3+K2-7 spray and unlock 
              your financial potential with a powerful 10-income business opportunity.
            </p>
            
            <div className="hero-ctas">
              <Link to="/business" className="btn btn-primary btn-glow">
                Explore Business Plan <ArrowRight size={20} />
              </Link>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          <StaggerContainer className="hero-stats-strip">
            <StaggerItem className="stat-item">
              <TrendingUp className="stat-icon" />
              <span>10 Income Streams</span>
            </StaggerItem>
            <StaggerItem className="stat-item">
              <Percent className="stat-icon" />
              <span>35% Retail Profit</span>
            </StaggerItem>
            <StaggerItem className="stat-item">
              <GitBranch className="stat-icon" />
              <span>12% Binary Matching</span>
            </StaggerItem>
            <StaggerItem className="stat-item">
              <Wallet className="stat-icon" />
              <span>Weekly Payouts</span>
            </StaggerItem>
          </StaggerContainer>
        </div>
        
        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* SECTION 2 — TRUST STRIP */}
      <section className="trust-strip">
        <div className="container">
          <StaggerContainer className="trust-grid">
            <StaggerItem className="trust-item">
              <Building2 className="trust-icon" />
              <span>ROC Registered</span>
            </StaggerItem>
            <StaggerItem className="trust-item">
              <Shield className="trust-icon" />
              <span>ISO Certified</span>
            </StaggerItem>
            <StaggerItem className="trust-item">
              <Award className="trust-icon" />
              <span>GMP Approved</span>
            </StaggerItem>
            <StaggerItem className="trust-item">
              <FileCheck className="trust-icon" />
              <span>GST Compliant</span>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 3 — WHY NURAWELL */}
      <section className="why-section glass-mesh-bg">
        <div className="container">
          <AnimatedSection className="section-header text-center">
            <span className="kicker">WHY CHOOSE US</span>
            <h2 className="section-title">The Nurawell Advantage</h2>
          </AnimatedSection>
          
          <StaggerContainer className="advantages-grid">
            <StaggerItem className="glass-card advantage-card">
              <div className="icon-wrapper">
                <FlaskConical size={28} />
              </div>
              <h3>Science-Backed Formulation</h3>
              <p>Traditional wisdom meets modern research to bring you the highest efficacy.</p>
            </StaggerItem>
            <StaggerItem className="glass-card advantage-card">
              <div className="icon-wrapper">
                <Gem size={28} />
              </div>
              <h3>Premium Ingredients</h3>
              <p>ISO & GMP certified manufacturing ensuring unparalleled quality in every drop.</p>
            </StaggerItem>
            <StaggerItem className="glass-card advantage-card">
              <div className="icon-wrapper">
                <Users size={28} />
              </div>
              <h3>Direct Selling Opportunity</h3>
              <p>Maximize your growth with 10 robust income streams and weekly payouts.</p>
            </StaggerItem>
            <StaggerItem className="glass-card advantage-card">
              <div className="icon-wrapper">
                <GraduationCap size={28} />
              </div>
              <h3>Training & Support</h3>
              <p>Expert mentorship at every step to help you build and scale your empire.</p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 4 — PRODUCT SPOTLIGHT */}
      <section className="product-spotlight glass-mesh-bg">
        <div className="container">
          <AnimatedSection>
            <div className="spotlight-card glass-card">
              <div className="spotlight-image-area">
                <SprayCan size={64} className="spray-icon" />
                <div className="product-mock-text">Vitamin D3 + K2-7 Oral Spray</div>
              </div>
              <div className="spotlight-content">
                <h2>The Power of Two</h2>
                <div className="benefit-pills">
                  <div className="pill"><Heart size={16}/> Heart Health</div>
                  <div className="pill"><Bone size={16}/> Bone Strength</div>
                  <div className="pill"><ShieldCheck size={16}/> Immunity Shield</div>
                </div>
                <div className="pricing">
                  <span className="mrp">MRP ₹1,100</span>
                  <span className="dp">DP ₹750</span>
                </div>
                <Link to="/product" className="btn btn-primary">
                  View Product Details
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SECTION 5 — BUSINESS OPPORTUNITY TEASER */}
      <section className="business-teaser-section dark-section">
        <div className="container">
          <AnimatedSection className="section-header text-center">
            <span className="kicker kicker-light">BUSINESS OPPORTUNITY</span>
            <h2 className="section-title text-white">Three Paths to Financial Freedom</h2>
          </AnimatedSection>
          
          <StaggerContainer className="packs-grid">
            <StaggerItem className="pack-card glass-card dark-variant">
              <h3>Personal Pack</h3>
              <div className="price">₹3,300</div>
              <div className="earning-potential">Up to ₹50K / week</div>
              <Link to="/business" className="btn btn-outline-light">View Details</Link>
            </StaggerItem>
            <StaggerItem className="pack-card glass-card dark-variant popular">
              <div className="popular-badge">POPULAR</div>
              <h3>Plus Pack</h3>
              <div className="price">₹6,600</div>
              <div className="earning-potential">Up to ₹1L / week</div>
              <Link to="/business" className="btn btn-primary">Choose Plus</Link>
            </StaggerItem>
            <StaggerItem className="pack-card glass-card dark-variant">
              <h3>Premium Pack</h3>
              <div className="price">₹9,900</div>
              <div className="earning-potential">Up to ₹2L / week</div>
              <Link to="/business" className="btn btn-outline-light">View Details</Link>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 6 — SOCIAL PROOF / TESTIMONIAL PLACEHOLDER */}
      <section className="testimonials-section">
        <div className="container">
          <AnimatedSection className="section-header text-center">
            <h2 className="section-title">Success Stories</h2>
          </AnimatedSection>
          
          <div className="testimonials-grid">
            {[1, 2, 3].map((item) => (
              <AnimatedSection key={item} className="testimonial-card glass-card border-accent">
                <Quote className="quote-icon" />
                <p className="quote-text">
                  "Nurawell has completely transformed my perspective on wellness and financial independence. The support system is unmatched."
                </p>
                <div className="author-info">
                  <strong>Priya Sharma</strong>
                  <span>New Delhi</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — FINAL CTA BAND */}
      <section className="final-cta-band">
        <div className="container">
          <AnimatedSection className="cta-content text-center">
            <h2>Ready to Start Your Journey?</h2>
            <p>Connect with Rajendra Kumar Tiwari and take the first step towards your dreams.</p>
            <div className="cta-buttons">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                Chat on WhatsApp
              </a>
              <Link to="/business" className="btn btn-light">
                View Business Plan
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
