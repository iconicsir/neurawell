import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Heart, Bone, Smile, Shield, Activity, 
  Sparkles, HeartPulse, Brain, Award, Gem, ThumbsUp 
} from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, GlassCard } from '../components/ui/AnimatedComponents';
import './Product.css';

const Product = () => {
  return (
    <div className="product-page">
      {/* Section 1 — Product Hero */}
      <section className="product-hero glass-mesh-bg">
        <div className="container">
          <AnimatedSection className="product-hero__content">
            <h1 className="product-hero__title">Vitamin D3 + K2-7 Oral Spray</h1>
            <h2 className="product-hero__subtitle">
              <span className="gradient-text">The Power of Two</span>
            </h2>
            
            <div className="product-hero__image-wrapper">
              <div className="product-hero__video-container glass-card">
                <video
                  className="product-hero__video"
                  src="/showcase.webm"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                />
              </div>
            </div>

            <div className="product-hero__pricing">
              <div className="price-box">
                <p className="mrp-text">MRP <span className="strikethrough">₹1,100</span></p>
                <p className="dp-text">DP <span>₹750</span></p>
                <p className="distributor-text">For Distributors</p>
              </div>
              <div className="save-badge">Save 32%</div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Section 2 — 8 Benefits Grid */}
      <section className="product-benefits glass-mesh-bg">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-kicker">HEALTH BENEFITS</span>
            <h2 className="section-title">Complete Wellness in Every Spray</h2>
          </AnimatedSection>

          <StaggerContainer className="benefits-grid">
            {[
              { icon: Heart, title: 'Heart Health', desc: 'Supports cardiovascular wellness' },
              { icon: Bone, title: 'Strong Bones', desc: 'Enhances calcium absorption for bone density' },
              { icon: Smile, title: 'Dental Health', desc: 'Strengthens teeth and gums' },
              { icon: Shield, title: 'Immunity Boost', desc: 'Fortifies natural immune defense' },
              { icon: Activity, title: 'Blood Sugar Support', desc: 'Helps maintain healthy glucose levels' },
              { icon: Sparkles, title: 'Radiant Skin', desc: 'Promotes healthy skin from within' },
              { icon: HeartPulse, title: 'Better Circulation', desc: 'Supports healthy blood flow' },
              { icon: Brain, title: 'Brain Function', desc: 'Supports cognitive health and focus' }
            ].map((benefit, index) => (
              <StaggerItem key={index}>
                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <benefit.icon className="benefit-icon" size={28} />
                  </div>
                  <h3 className="benefit-title">{benefit.title}</h3>
                  <p className="benefit-desc">{benefit.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 3 — How to Use (6 Steps) */}
      <section className="product-usage">
        <div className="container">
          <AnimatedSection className="section-header">
            <h2 className="section-title">Simple 6-Step Usage</h2>
          </AnimatedSection>

          <StaggerContainer className="usage-grid">
            {[
              { num: '01', title: 'Shake Well', desc: 'Shake the bottle before each use' },
              { num: '02', title: 'Spray Under Tongue', desc: 'Spray under tongue or inner cheek' },
              { num: '03', title: '4 Sprays Daily', desc: 'Take 4 sprays per day for optimal results' },
              { num: '04', title: 'Any Time of Day', desc: 'No food or time restrictions' },
              { num: '05', title: 'Hold Before Swallowing', desc: 'Hold for 30 seconds before swallowing' },
              { num: '06', title: 'Store Cool & Dry', desc: 'Keep in a cool, dry place' }
            ].map((step, index) => (
              <StaggerItem key={index}>
                <div className="usage-card">
                  <div className="usage-badge">{step.num}</div>
                  <h3 className="usage-title">{step.title}</h3>
                  <p className="usage-desc">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 4 — Quality Badges */}
      <section className="quality-badges-section">
        <div className="container">
          <AnimatedSection className="quality-badges-row">
            <div className="quality-badge-item">
              <Shield size={32} />
              <span>ISO Certified</span>
            </div>
            <div className="quality-badge-item">
              <Award size={32} />
              <span>GMP Approved</span>
            </div>
            <div className="quality-badge-item">
              <Gem size={32} />
              <span>Premium Quality</span>
            </div>
            <div className="quality-badge-item">
              <ThumbsUp size={32} />
              <span>100% Satisfaction</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Section 5 — CTA */}
      <section className="cta-banner">
        <AnimatedSection className="container cta-content">
          <h2>Order Your Spray Today</h2>
          <a 
            href="https://wa.me/917974032006?text=Hi%20Rajendra%20ji%2C%20I%27m%20interested%20in%20the%20Vitamin%20D3%2BK2-7%20Spray"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            Order via WhatsApp &rarr;
          </a>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Product;
