import React, { useState, useEffect } from 'react';
import { REWARDS_DATA, CONTEST_DATA, CORE_PILLARS } from '../../data/rewardsData';
import './RewardsLadder.css';

export default function RewardsLadder() {
  const [selectedRankId, setSelectedRankId] = useState(1);
  const [activeTierFilter, setActiveTierFilter] = useState('all');
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const selectedRank = REWARDS_DATA.find((r) => r.id === selectedRankId) || REWARDS_DATA[0];

  // Auto-play / Growth walkthrough animation option
  useEffect(() => {
    let interval = null;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setSelectedRankId((prev) => (prev >= REWARDS_DATA.length ? 1 : prev + 1));
      }, 3200);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const filteredRanks =
    activeTierFilter === 'all'
      ? REWARDS_DATA
      : REWARDS_DATA.filter((r) => r.tier === activeTierFilter);

  const progressPercentage = ((selectedRank.id - 1) / (REWARDS_DATA.length - 1)) * 100;

  const handleWhatsAppInquiry = (rank) => {
    const text = encodeURIComponent(
      `Hi Rajendra ji, I'm interested in the Nurawell Business Plan. Can you guide me on how to achieve ${rank.rankNumber} (${rank.title}) and qualify for the ${rank.rewardTitle}?`
    );
    window.open(`https://wa.me/917974032006?text=${text}`, '_blank');
  };

  const handleContestInquiry = () => {
    const text = encodeURIComponent(
      `Hi Rajendra ji, I want to qualify for the Nurawell Goa Launch Contest (2 Nights / 3 Days)! Please share the details.`
    );
    window.open(`https://wa.me/917974032006?text=${text}`, '_blank');
  };

  // Helper icon renderer
  const renderFallbackIcon = (type) => {
    switch (type) {
      case 'shirt':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.47a1 1 0 00.99.84H6v10a2 2 0 002 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.47a2 2 0 00-1.34-2.23z" />
          </svg>
        );
      case 'voucher':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <line x1="2" y1="10" x2="22" y2="10" />
            <circle cx="7" cy="15" r="1.5" />
            <circle cx="12" cy="15" r="1.5" />
            <circle cx="17" cy="15" r="1.5" />
          </svg>
        );
      case 'watch':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="6" y="7" width="12" height="10" rx="3" />
            <path d="M9 7V3a1 1 0 011-1h4a1 1 0 011 1v4" />
            <path d="M9 17v4a1 1 0 001 1h4a1 1 0 001-1v-4" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        );
      case 'tablet':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case 'projector':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="8" width="20" height="10" rx="2" />
            <circle cx="16" cy="13" r="3" />
            <line x1="6" y1="11" x2="10" y2="11" />
            <line x1="6" y1="15" x2="10" y2="15" />
            <path d="M6 18l-2 3M18 18l2 3" />
          </svg>
        );
      case 'laptop_trip':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M2 20h20" />
            <path d="M9 10l3-3 3 3" />
            <path d="M12 7v7" />
          </svg>
        );
      case 'plane_car':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.9-.2-1.8.3-2.1 1.2l-.2.7 6.4 3.7-3.2 3.2-2.3-.6-.8.8 2.5 1.5 1.5 2.5.8-.8-.6-2.3 3.2-3.2 3.7 6.4.7-.2c.9-.3 1.4-1.2 1.2-2.1z" />
          </svg>
        );
      case 'gold':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
        );
      case 'car_swift':
      case 'car_creta':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 17h14M5 17a2 2 0 01-2-2v-3a3 3 0 012.3-2.9l2.8-1.4A4 4 0 0110 7h4a4 4 0 011.9.7l2.8 1.4A3 3 0 0121 12v3a2 2 0 01-2 2M5 17a2 2 0 104 0M15 17a2 2 0 104 0" />
          </svg>
        );
      case 'house':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        );
      case 'car_benz':
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="2" x2="12" y2="12" />
            <line x1="12" y1="12" x2="4" y2="18" />
            <line x1="12" y1="12" x2="20" y2="18" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" className="reward-svg-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="8" r="7" />
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
          </svg>
        );
    }
  };

  return (
    <section className="rewards-section" id="rewards-ladder">
      {/* Header with Luxury Brand Accent */}
      <div className="rewards-header">
        <div className="rewards-pretitle-badge">
          <span className="sparkle">✨</span>
          <span>NURAWELL RECOGNITION PROGRAM</span>
          <span className="sparkle">✨</span>
        </div>
        <h2 className="rewards-main-title">
          Rewards &amp; Rank Recognition
        </h2>
        <p className="rewards-quote">
          "The More People You Help, The Bigger Your Rewards."
        </p>
        <p className="rewards-subtitle">
          Celebrate your leadership milestones. As your binary sales volume expands, unlock luxury automobiles, exotic international trips, real estate funds, and pure gold rewards.
        </p>
      </div>

      {/* Career Ladder Growth Progress Simulator */}
      <div className="growth-simulator-card">
        <div className="simulator-top-bar">
          <div className="simulator-info">
            <span className="simulator-label">INTERACTIVE CAREER GROWTH SIMULATOR</span>
            <span className="simulator-status">
              Showing Rank {selectedRank.id} of 12 &bull; <strong>{selectedRank.title}</strong>
            </span>
          </div>

          <div className="simulator-controls">
            <button
              className={`autoplay-btn ${isAutoPlaying ? 'active' : ''}`}
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              title="Toggle automatic rank progression"
            >
              {isAutoPlaying ? '⏸ Pause Growth Tour' : '▶ Play Growth Tour'}
            </button>
          </div>
        </div>

        {/* Dynamic Growth Bar */}
        <div className="growth-track-container">
          <div className="growth-track-bg">
            <div
              className="growth-track-fill"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Stepper Node Points */}
          <div className="growth-nodes-row">
            {REWARDS_DATA.map((rank) => {
              const isPassed = rank.id <= selectedRank.id;
              const isCurrent = rank.id === selectedRank.id;
              return (
                <button
                  key={rank.id}
                  className={`growth-node-btn ${isPassed ? 'passed' : ''} ${
                    isCurrent ? 'current pulse' : ''
                  }`}
                  onClick={() => {
                    setSelectedRankId(rank.id);
                    setIsAutoPlaying(false);
                  }}
                  title={`${rank.rankNumber}: ${rank.title} (${rank.binaryIncome})`}
                >
                  <span className="node-number">{rank.id}</span>
                  <span className="node-tooltip">
                    <strong>{rank.title}</strong>
                    <small>{rank.binaryIncome}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Growth Metric Badges */}
        <div className="growth-metrics-row">
          <div className="metric-box">
            <span className="metric-title">CURRENT RANK</span>
            <span className="metric-val highlight-gold">{selectedRank.rankNumber}</span>
          </div>
          <div className="metric-box">
            <span className="metric-title">TITLE</span>
            <span className="metric-val">{selectedRank.title}</span>
          </div>
          <div className="metric-box">
            <span className="metric-title">TOTAL BINARY INCOME REQUIRED</span>
            <span className="metric-val highlight-teal">{selectedRank.binaryIncome}</span>
          </div>
          <div className="metric-box">
            <span className="metric-title">REWARD</span>
            <span className="metric-val highlight-gold">{selectedRank.rewardShort}</span>
          </div>
        </div>
      </div>

      {/* Featured Active Rank Showcase (Deep Explanation + Image Placeholder) */}
      <div className="active-rank-showcase animate-fade-in" key={selectedRank.id}>
        <div className="showcase-glow-backdrop" />

        <div className="showcase-grid">
          {/* Left Column: Image Placeholder with Luxury Gold Frame */}
          <div className="showcase-visual-col">
            <div className="gold-ring-wrapper">
              <div className="gold-ring-inner">
                {/* Visual Image / Placeholder Box */}
                <div className="reward-image-placeholder-box">
                  <div className="placeholder-shimmer-effect" />
                  <div className="placeholder-icon-badge">
                    {renderFallbackIcon(selectedRank.iconType)}
                  </div>
                  <div className="placeholder-overlay-tag">
                    <span className="camera-icon">📷</span>
                    <span>Reward Image Asset</span>
                  </div>
                  <code className="placeholder-filename">
                    {selectedRank.imagePlaceholder}
                  </code>
                </div>
              </div>
              <div className="rank-trophy-tag">
                <span>🏆</span>
                <span>{selectedRank.rankNumber}</span>
              </div>
            </div>
            
            <div className="visual-tagline">
              <span>{selectedRank.tagline}</span>
            </div>
          </div>

          {/* Right Column: In-depth Explanation & Earnings Milestones */}
          <div className="showcase-details-col">
            <div className="showcase-badge-row">
              <span className={`tier-badge tier-${selectedRank.tier}`}>
                {selectedRank.tierName}
              </span>
              <span className="income-badge">
                <span className="rupee-icon">₹</span>
                Required Binary Income: <strong>{selectedRank.binaryIncome}</strong>
              </span>
            </div>

            <h3 className="showcase-rank-title">
              {selectedRank.title}
            </h3>

            <div className="showcase-reward-banner">
              <span className="gift-emoji">🎁</span>
              <div>
                <span className="reward-label">QUALIFIED REWARD</span>
                <h4 className="reward-name">{selectedRank.rewardTitle}</h4>
              </div>
            </div>

            <p className="showcase-description">
              {selectedRank.description}
            </p>

            <div className="showcase-highlights-box">
              <h5 className="highlights-title">Key Qualification &amp; Reward Perks:</h5>
              <ul className="highlights-list">
                {selectedRank.highlights.map((item, idx) => (
                  <li key={idx}>
                    <span className="check-bullet">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="growth-impact-callout">
              <span className="growth-icon">🚀</span>
              <p>
                <strong>Career Impact:</strong> {selectedRank.growthBenefit}
              </p>
            </div>

            {/* Navigation & WhatsApp CTA */}
            <div className="showcase-actions-row">
              <div className="step-nav-buttons">
                <button
                  className="step-btn prev"
                  disabled={selectedRank.id === 1}
                  onClick={() => {
                    setSelectedRankId((prev) => Math.max(1, prev - 1));
                    setIsAutoPlaying(false);
                  }}
                >
                  &larr; Previous Rank
                </button>
                <button
                  className="step-btn next"
                  disabled={selectedRank.id === REWARDS_DATA.length}
                  onClick={() => {
                    setSelectedRankId((prev) => Math.min(REWARDS_DATA.length, prev + 1));
                    setIsAutoPlaying(false);
                  }}
                >
                  Next Rank &rarr;
                </button>
              </div>

              <button
                className="claim-whatsapp-btn"
                onClick={() => handleWhatsAppInquiry(selectedRank)}
              >
                <span>Chat with Rajendra ji to Qualify</span>
                <span className="btn-arrow">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* All 12 Ranks Explorer & Tier Filter */}
      <div className="ranks-explorer-section glass-mesh-bg">
        <div className="explorer-header">
          <div>
            <h3 className="explorer-title">Complete 12-Rank Ladder Overview</h3>
            <p className="explorer-desc">
              Filter by rank tier or click any card to inspect binary qualification details and rewards.
            </p>
          </div>

          <div className="tier-filter-tabs">
            <button
              className={`filter-tab ${activeTierFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTierFilter('all')}
            >
              All Ranks (12)
            </button>
            <button
              className={`filter-tab ${activeTierFilter === 'foundation' ? 'active' : ''}`}
              onClick={() => setActiveTierFilter('foundation')}
            >
              Foundation (1–4)
            </button>
            <button
              className={`filter-tab ${activeTierFilter === 'leadership' ? 'active' : ''}`}
              onClick={() => setActiveTierFilter('leadership')}
            >
              Leadership (5–6)
            </button>
            <button
              className={`filter-tab ${activeTierFilter === 'diamond' ? 'active' : ''}`}
              onClick={() => setActiveTierFilter('diamond')}
            >
              Diamond Club (7–10)
            </button>
            <button
              className={`filter-tab ${activeTierFilter === 'crown' ? 'active' : ''}`}
              onClick={() => setActiveTierFilter('crown')}
            >
              Crown Royalty (11–12)
            </button>
          </div>
        </div>

        {/* 12 Rank Cards Grid */}
        <div className="ranks-grid">
          {filteredRanks.map((rank) => {
            const isSelected = rank.id === selectedRank.id;
            return (
              <div
                key={rank.id}
                className={`rank-card ${isSelected ? 'selected' : ''} tier-border-${rank.tier}`}
                onClick={() => {
                  setSelectedRankId(rank.id);
                  setIsAutoPlaying(false);
                  const el = document.getElementById('rewards-ladder');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className="card-top-bar">
                  <span className="card-rank-num">{rank.rankNumber}</span>
                  <span className={`card-tier-pill ${rank.tier}`}>{rank.tierName.split(' ')[0]}</span>
                </div>

                {/* Card Thumbnail Placeholder */}
                <div className="card-thumb-placeholder">
                  <div className="card-icon">{renderFallbackIcon(rank.iconType)}</div>
                  <span className="card-placeholder-text">Image: {rank.rewardShort}</span>
                </div>

                <div className="card-body">
                  <h4 className="card-title">{rank.title}</h4>
                  
                  <div className="card-income-box">
                    <span className="income-label">Binary Income</span>
                    <span className="income-amount">{rank.binaryIncome}</span>
                  </div>

                  <div className="card-reward-box">
                    <span className="reward-label">Reward</span>
                    <span className="reward-val">{rank.rewardTitle}</span>
                  </div>
                </div>

                <div className="card-footer">
                  <button className="card-select-btn">
                    {isSelected ? '★ Active Milestone' : 'Inspect Details →'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Special Goa Launch Contest Spotlight */}
      <div className="contest-spotlight-card">
        <div className="contest-card-badge">HOT CONTEST</div>
        <div className="contest-grid">
          <div className="contest-text-col">
            <h3 className="contest-title">{CONTEST_DATA.title}</h3>
            <h4 className="contest-subtitle">{CONTEST_DATA.subtitle}</h4>
            
            <div className="contest-rule-box">
              <span className="rule-label">QUALIFICATION RULE:</span>
              <p className="rule-desc">{CONTEST_DATA.qualificationRule}</p>
            </div>

            <ul className="contest-perks-list">
              {CONTEST_DATA.highlights.map((h, i) => (
                <li key={i}>
                  <span className="palm-icon">🌴</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <button className="contest-cta-btn" onClick={handleContestInquiry}>
              <span>Apply for Goa Contest on WhatsApp</span>
              <span className="cta-arrow">&rarr;</span>
            </button>
          </div>

          <div className="contest-image-col">
            <div className="contest-placeholder-box">
              <div className="contest-placeholder-content">
                <span className="goa-icon">🏖️</span>
                <h4>Goa Contest Beach Visual</h4>
                <p>2 Nights / 3 Days Launch Celebration</p>
                <code>{CONTEST_DATA.imagePlaceholder}</code>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Company Pillars & Dedication */}
      <div className="pillars-section">
        <div className="pillars-header">
          <h3 className="pillars-title">Your Success Brings Pride to the Company</h3>
          <p className="pillars-subtitle">
            Rewards for your unwavering consistency, commitment, and leadership excellence.
          </p>
        </div>

        <div className="pillars-grid">
          {CORE_PILLARS.map((pillar, idx) => (
            <div key={idx} className="pillar-card">
              <div className="pillar-icon-box">
                {idx === 0 && '📈'}
                {idx === 1 && '🛡️'}
                {idx === 2 && '💡'}
                {idx === 3 && '👑'}
              </div>
              <h4 className="pillar-card-title">{pillar.title}</h4>
              <p className="pillar-card-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
