import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye, Target, User, FileText } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, GlassCard } from '../components/ui/AnimatedComponents';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Section 1 — Company Hero */}
      <section className="about-hero glass-mesh-bg glass-mesh-bg--dark">
        <div className="container">
          <AnimatedSection className="about-hero__content">
            <h1 className="about-hero__title">About Nurawell Wellness</h1>
            <p className="about-hero__subtext">
              Building India's healthiest community through science-backed wellness products and empowering business opportunities.
            </p>
            <div className="about-hero__trust-badges">
              <span>ROC Registered Bangalore</span>
              <span className="divider">|</span>
              <span>Karnataka, India</span>
              <span className="divider">|</span>
              <span>Est. 2024</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Section 2 — Vision & Mission */}
      <section className="vision-mission-section">
        <div className="container">
          <div className="vision-mission-grid">
            <GlassCard className="vision-card">
              <div className="card-icon-wrapper">
                <Eye size={32} />
              </div>
              <h2 className="card-title">Our Vision</h2>
              <p className="card-desc">
                To become India's most trusted wellness brand, empowering millions through health-first products and sustainable income opportunities.
              </p>
            </GlassCard>
            <GlassCard className="mission-card">
              <div className="card-icon-wrapper">
                <Target size={32} />
              </div>
              <h2 className="card-title">Our Mission</h2>
              <p className="card-desc">
                To deliver world-class health supplements through an ethical direct-selling model that transforms lives and builds lasting financial independence.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Section 3 — Leadership Team */}
      <section className="leadership-section glass-mesh-bg">
        <div className="container">
          <AnimatedSection className="section-header">
            <h2 className="section-title">Leadership & Expertise</h2>
          </AnimatedSection>
          
          <StaggerContainer className="leadership-grid">
            <StaggerItem>
              <div className="leader-card">
                <div className="leader-photo">
                  <User size={48} className="placeholder-icon" />
                </div>
                <h3 className="leader-name">Priyanka Naik</h3>
                <p className="leader-title">Co-Founder</p>
                <p className="leader-creds">14+ years in banking, network marketing & training</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="leader-card">
                <div className="leader-photo">
                  <User size={48} className="placeholder-icon" />
                </div>
                <h3 className="leader-name">Yogesh Ugvekar</h3>
                <p className="leader-title">Co-Founder</p>
                <p className="leader-creds">25+ years across banking, insurance, FMCG, education & network marketing</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="leader-card">
                <div className="leader-photo">
                  <User size={48} className="placeholder-icon" />
                </div>
                <h3 className="leader-name">Dr. Kailash Diwan</h3>
                <p className="leader-title">CEO</p>
                <p className="leader-creds">MBBS, MS, FRCS (London), LLB, MBA — International research & advisory</p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Section 4 — Company Documents */}
      <section className="documents-section">
        <div className="container">
          <AnimatedSection className="section-header">
            <h2 className="section-title">Verified & Registered</h2>
          </AnimatedSection>

          <StaggerContainer className="documents-grid">
            {[
              'Certificate of Incorporation',
              'GST Registration',
              'TAN Certificate'
            ].map((doc, index) => (
              <StaggerItem key={index}>
                <div className="document-card">
                  <FileText size={40} className="doc-icon" />
                  <h3 className="doc-title">{doc}</h3>
                  <p className="doc-status">Document on file</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 5 — CTA */}
      <section className="about-cta-section">
        <AnimatedSection className="container cta-content">
          <h2>Join Our Growing Family</h2>
          <div className="cta-actions">
            <a 
              href="https://wa.me/917974032006?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20joining%20Nurawell"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              Contact on WhatsApp
            </a>
            <Link to="/contact" className="secondary-btn">
              View Contact Details
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default About;
