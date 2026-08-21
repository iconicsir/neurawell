import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_PACKS, TEN_INCOME_STREAMS, PAYOUT_TERMS } from '../../data/businessPlanData';
import LeadForm from '../LeadForm';
import './BusinessPlanViewer.css';

export default function BusinessPlanViewer() {
  const [selectedPackId, setSelectedPackId] = useState('premium');
  const [activeStreamId, setActiveStreamId] = useState(1);
  const [leftBV, setLeftBV] = useState(50000);
  const [rightBV, setRightBV] = useState(30000);

  const selectedPack = BUSINESS_PACKS.find((p) => p.id === selectedPackId) || BUSINESS_PACKS[2];
  const activeStream = TEN_INCOME_STREAMS.find((s) => s.id === activeStreamId) || TEN_INCOME_STREAMS[0];

  // Binary Calculator Logic
  const matchedBV = Math.min(leftBV, rightBV);
  const binaryPayout = Math.round(matchedBV * 0.12);
  const carryForwardBV = Math.abs(leftBV - rightBV);
  const carryForwardLeg = leftBV >= rightBV ? 'Left Leg' : 'Right Leg';

  const handlePackWhatsApp = (pack) => {
    const text = encodeURIComponent(
      `Hi Rajendra ji, I want to start with the Nurawell ${pack.name} (${pack.price} / ${pack.bv}). Please guide me with the KYC and registration process.`
    );
    window.open(`https://wa.me/917974032006?text=${text}`, '_blank');
  };

  const handleIncomeStreamWhatsApp = (stream) => {
    const text = encodeURIComponent(
      `Hi Rajendra ji, I'm reviewing the Nurawell Business Plan and want to understand ${stream.number} ${stream.title} (${stream.percentage}) in detail.`
    );
    window.open(`https://wa.me/917974032006?text=${text}`, '_blank');
  };

  return (
    <div className="biz-plan-container">
      {/* 1. LUXURY EXECUTIVE HERO SECTION */}
      <section className="biz-hero">
        <div className="biz-hero-glow" />
        <div className="biz-hero-content">
          <div className="biz-pretitle-pill">
            <span className="sparkle">◆</span>
            <span>NURAWELL COMPENSATION MATRIX &bull; WEALTH ARCHITECTURE</span>
            <span className="sparkle">◆</span>
          </div>

          <h1 className="biz-hero-title">
            The 10-Income Binary Wealth Engine
          </h1>
          <p className="biz-hero-hindi-tagline">
            “जहाँ सपने हकीकत बनते हैं &bull; Where Vision Meets Financial Freedom”
          </p>
          <p className="biz-hero-lead">
            Engineered with deep mathematical precision: Up to 35% retail margin, 12% lifetime carry-forward binary matching, 50% direct sponsor team support, and 2-level upline royalties.
          </p>

          {/* Quick Metrics Bar */}
          <div className="biz-stats-ribbon">
            <div className="stat-card">
              <span className="stat-number">10</span>
              <span className="stat-label">Income Streams</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <span className="stat-number">35%</span>
              <span className="stat-label">Retail Profit Margin</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <span className="stat-number">12%</span>
              <span className="stat-label">Pair Matching Bonus</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <span className="stat-number">50%</span>
              <span className="stat-label">Direct Team Support</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <span className="stat-number">Weekly</span>
              <span className="stat-label">Direct Bank Payouts</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACTIVATION PACKS (LUXURY PRICING TIERS) */}
      <section className="biz-packs-section glass-mesh-bg">
        <div className="section-header-centered">
          <span className="section-kicker">STEP 1: CHOOSE YOUR LAUNCHPAD</span>
          <h2 className="section-heading">Business Activation Packs</h2>
          <p className="section-subtext">
            Activate your direct seller ID on MRP with KYC. Enjoy a 60-day upgrade window to escalate your weekly capping potential.
          </p>
        </div>

        <div className="packs-grid">
          {BUSINESS_PACKS.map((pack) => {
            const isSelected = pack.id === selectedPackId;
            return (
              <div
                key={pack.id}
                className={`pack-card ${isSelected ? 'selected' : ''} ${pack.isPopular ? 'popular' : ''}`}
                onClick={() => setSelectedPackId(pack.id)}
              >
                {pack.isPopular && <div className="pack-popular-badge">RECOMMENDED FOR LEADERS</div>}
                
                <div className="pack-top">
                  <span className="pack-badge-pill">{pack.badge}</span>
                  <h3 className="pack-name">{pack.name}</h3>
                  <div className="pack-price-box">
                    <span className="pack-price">{pack.price}</span>
                    <span className="pack-bv-tag">{pack.bv}</span>
                  </div>
                  <p className="pack-tagline">{pack.tagline}</p>
                </div>

                <div className="pack-capping-box">
                  <div className="capping-row">
                    <span className="capping-label">Weekly Binary Cap:</span>
                    <strong className="capping-val">{pack.weeklyCap}</strong>
                  </div>
                  <div className="capping-row">
                    <span className="capping-label">Team Support Cap:</span>
                    <strong className="capping-val">{pack.teamSupportCap}</strong>
                  </div>
                </div>

                <ul className="pack-perks-list">
                  {pack.perks.map((perk, i) => (
                    <li key={i}>
                      <span className="check-icon">✓</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="pack-cta-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePackWhatsApp(pack);
                  }}
                >
                  <span>Activate {pack.name}</span>
                  <span className="arrow">&rarr;</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Upgrade Policy Banner */}
        <div className="upgrade-policy-banner">
          <div className="policy-icon">⏳</div>
          <div className="policy-content">
            <h4>60-Day Flexible Upgrade Guarantee</h4>
            <p>
              Start comfortably at the Personal Pack (₹3,300) and upgrade to Plus (₹6,600) or Premium (₹9,900) anytime within 60 days from activation date to maximize your weekly payout limits.
            </p>
          </div>
        </div>
      </section>

      {/* 3. COMPLETE 10-INCOME STREAM ARCHITECTURE */}
      <section className="biz-streams-section glass-mesh-bg">
        <div className="section-header-centered">
          <span className="section-kicker">STEP 2: 10 POWERFUL REVENUE CHANNELS</span>
          <h2 className="section-heading">The 10 Income Streams Explored</h2>
          <p className="section-subtext">
            Designed for continuous compound growth. Select any income channel below to view mathematical formulas and live worked examples.
          </p>
        </div>

        {/* Income Stream Navigation Tabs */}
        <div className="stream-tabs-scroller">
          {TEN_INCOME_STREAMS.map((stream) => {
            const isActive = stream.id === activeStreamId;
            return (
              <button
                key={stream.id}
                className={`stream-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveStreamId(stream.id)}
              >
                <span className="tab-num">{stream.number}</span>
                <span className="tab-title">{stream.shortTitle}</span>
                <span className="tab-pct">{stream.percentage}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Income Stream Deep-Dive Card */}
        <div className="stream-detail-card" key={activeStream.id}>
          <div className="stream-detail-header">
            <div className="stream-header-left">
              <div className="stream-badge-row">
                <span className="stream-number-tag">{activeStream.number} STREAM</span>
                <span className="stream-badge-type">{activeStream.badge}</span>
                <span className="stream-percentage-badge">{activeStream.percentage}</span>
              </div>
              <h3 className="stream-main-title">{activeStream.title}</h3>
              <p className="stream-tagline-text">{activeStream.tagline}</p>
            </div>

            <div className="stream-header-right">
              <button
                className="stream-discuss-btn"
                onClick={() => handleIncomeStreamWhatsApp(activeStream)}
              >
                <span>Discuss {activeStream.shortTitle} on WhatsApp</span>
                <span>💬</span>
              </button>
            </div>
          </div>

          <div className="stream-formula-strip">
            <span className="formula-label">MATHEMATICAL FORMULA:</span>
            <code className="formula-code">{activeStream.formula}</code>
          </div>

          <div className="stream-body-grid">
            <div className="stream-explanation-box">
              <h4>Mechanism &amp; Rules</h4>
              <p>{activeStream.summary}</p>
              <div className="takeaway-callout">
                <span className="takeaway-star">★</span>
                <p><strong>Executive Insight:</strong> {activeStream.keyTakeaway}</p>
              </div>
            </div>

            <div className="stream-example-box">
              <div className="example-header">
                <span className="example-icon">📊</span>
                <h4>{activeStream.example.title}</h4>
              </div>
              <div className="example-steps">
                <div className="example-step">
                  <span className="step-badge">01</span>
                  <p>{activeStream.example.step1}</p>
                </div>
                <div className="example-step">
                  <span className="step-badge">02</span>
                  <p>{activeStream.example.step2}</p>
                </div>
                <div className="example-result-pill">
                  <span className="result-icon">💰</span>
                  <p>{activeStream.example.result}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIVE INTERACTIVE BINARY & MATCHING CALCULATOR */}
      <section className="biz-calc-section">
        <div className="calc-card">
          <div className="calc-header">
            <div>
              <span className="calc-kicker">PROJECTION TOOL</span>
              <h3 className="calc-title">Interactive Binary Matching Calculator</h3>
              <p className="calc-desc">
                Simulate your Left Leg and Right Leg team volumes to observe real-time 12% matching payouts and lifetime carry-forward accumulation.
              </p>
            </div>
            <div className="calc-badge">
              <span>12% BINARY ENGINE</span>
            </div>
          </div>

          <div className="calc-grid">
            {/* Sliders Column */}
            <div className="calc-inputs-col">
              <div className="slider-group">
                <div className="slider-label-row">
                  <label htmlFor="leftBV">Left Team Volume (SBV)</label>
                  <span className="slider-val-tag">{leftBV.toLocaleString()} BV</span>
                </div>
                <input
                  id="leftBV"
                  type="range"
                  min="0"
                  max="200000"
                  step="1000"
                  value={leftBV}
                  onChange={(e) => setLeftBV(Number(e.target.value))}
                  className="calc-range-slider"
                />
                <div className="preset-buttons">
                  <button onClick={() => setLeftBV(6300)}>6,300 BV</button>
                  <button onClick={() => setLeftBV(50000)}>50,000 BV</button>
                  <button onClick={() => setLeftBV(100000)}>1,00,000 BV</button>
                  <button onClick={() => setLeftBV(200000)}>2,00,000 BV</button>
                </div>
              </div>

              <div className="slider-group">
                <div className="slider-label-row">
                  <label htmlFor="rightBV">Right Team Volume (SBV)</label>
                  <span className="slider-val-tag">{rightBV.toLocaleString()} BV</span>
                </div>
                <input
                  id="rightBV"
                  type="range"
                  min="0"
                  max="200000"
                  step="1000"
                  value={rightBV}
                  onChange={(e) => setRightBV(Number(e.target.value))}
                  className="calc-range-slider"
                />
                <div className="preset-buttons">
                  <button onClick={() => setRightBV(6300)}>6,300 BV</button>
                  <button onClick={() => setRightBV(50000)}>50,000 BV</button>
                  <button onClick={() => setRightBV(100000)}>1,00,000 BV</button>
                  <button onClick={() => setRightBV(200000)}>2,00,000 BV</button>
                </div>
              </div>
            </div>

            {/* Results Display Column */}
            <div className="calc-results-col">
              <div className="result-metric-card highlight">
                <span className="metric-heading">ESTIMATED 12% MATCHING PAYOUT</span>
                <div className="metric-large-amount">
                  ₹{binaryPayout.toLocaleString()}
                </div>
                <span className="metric-calc-note">
                  Calculated as 12% of {matchedBV.toLocaleString()} Matched BV
                </span>
              </div>

              <div className="results-sub-grid">
                <div className="sub-metric-box">
                  <span className="sub-label">Matched Pair Volume:</span>
                  <strong className="sub-val">{matchedBV.toLocaleString()} BV</strong>
                </div>
                <div className="sub-metric-box">
                  <span className="sub-label">Carry Forward Balance:</span>
                  <strong className="sub-val text-gold">
                    {carryForwardBV.toLocaleString()} BV ({carryForwardLeg})
                  </strong>
                </div>
                <div className="sub-metric-box full-width">
                  <span className="sub-label">Projected 4-Week Run-Rate:</span>
                  <strong className="sub-val text-teal">
                    ₹{(binaryPayout * 4).toLocaleString()} / Month
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PAYOUT SYSTEM & GOVERNANCE */}
      <section className="biz-payout-section">
        <div className="payout-grid">
          <div className="payout-info-col">
            <span className="section-kicker">GOVERNANCE &amp; DISBURSAL</span>
            <h3 className="payout-heading">Transparent Weekly Payout Schedule</h3>
            <p className="payout-lead">
              Our automated billing cycle ensures seamless direct-to-bank settlements every week with full tax and statutory transparency.
            </p>

            <div className="payout-steps-list">
              <div className="payout-step-item">
                <div className="payout-step-icon">📅</div>
                <div>
                  <h4>Cut-Off: Every Friday (11:59 PM)</h4>
                  <p>All binary BV, direct referrals, and repurchase orders generated during the week are locked and tallied.</p>
                </div>
              </div>

              <div className="payout-step-item">
                <div className="payout-step-icon">💳</div>
                <div>
                  <h4>Disbursal: Every Monday</h4>
                  <p>Calculated earnings are deposited directly into your verified bank account via automated NEFT/IMPS transfer.</p>
                </div>
              </div>

              <div className="payout-step-item">
                <div className="payout-step-icon">📑</div>
                <div>
                  <h4>Statutory Compliance: 2% TDS</h4>
                  <p>All payouts are compliant with Government of India direct selling guidelines with standard 2% TDS deduction.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="training-info-col">
            <div className="training-card">
              <div className="training-stamp">
                <span>CERTIFIED</span>
              </div>
              <h4>Education &amp; Leadership Mastery</h4>
              <p>
                Weekly training webinars, product masterclasses, and offline leadership seminars conducted exclusively by <strong>Company Certified Trainers</strong>.
              </p>
              <ul className="training-list">
                <li>✓ Professional Product Presentation Scripts</li>
                <li>✓ Binary Team Building &amp; Duplication Workshops</li>
                <li>✓ Objection Handling &amp; Digital Prospecting</li>
                <li>✓ Fast-Track Fortune Bonus Mentorship</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GOLDEN GATEWAY TO DEDICATED REWARDS & RECOGNITION PAGE */}
      <section className="rewards-gateway-banner">
        <div className="gateway-content">
          <div className="gateway-badge">
            <span>👑 THE 12-RANK LADDER</span>
          </div>
          <h2 className="gateway-title">
            Step Up to Cars, Gold Bullion, and Luxury Retreats
          </h2>
          <p className="gateway-desc">
            Your binary performance unlocks the highest echelon of prestige in direct selling. Explore all 12 ranks—from Associate (₹2,000) to Royal Crown Ambassador (₹5 Crores Mercedes-Benz)—with our interactive growth simulator.
          </p>
          <div className="gateway-actions">
            <Link
              to="/rewards"
              className="gateway-primary-btn"
            >
              <span>Explore Rewards &amp; Rank Ladder Page</span>
              <span className="btn-arrow">&rarr;</span>
            </Link>
            <button
              className="gateway-secondary-btn"
              onClick={() => {
                const text = encodeURIComponent(
                  "Hi Rajendra ji, I have reviewed the Nurawell Business Plan and I'm ready to start. Please guide me."
                );
                window.open(`https://wa.me/917974032006?text=${text}`, '_blank');
              }}
            >
              <span>Chat Directly on WhatsApp</span>
              <span>💬</span>
            </button>
          </div>
        </div>
      </section>

      {/* 7. LEAD CAPTURE SECTION */}
      <LeadForm />
    </div>
  );
}
