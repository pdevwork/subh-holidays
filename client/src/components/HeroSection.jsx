import { Link } from 'react-router-dom';
import { Plane, ChevronDown, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="hero" id="hero-section">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
          alt="Beautiful tropical beach"
        />
        <div className="hero-bg-overlay" />
        <div className="hero-bg-pattern" />
      </div>

      {/* Floating particles */}
      <div className="hero-particles">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="hero-particle"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${5 + i}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <Sparkles size={16} />
          Best Deals on Domestic & International Tours
        </div>

        <h1>
          Explore the World with{' '}
          <span className="gradient-text">Shubh Holidays</span>
        </h1>

        <p className="hero-subtitle">
          Discover handcrafted holiday packages at unbeatable prices.
          From serene beaches to majestic mountains — your dream vacation starts here.
        </p>

        <div className="hero-actions">
          <Link to="/packages" className="btn btn-warm btn-lg">
            <Plane size={20} />
            Explore Packages
          </Link>
          <Link to="/contact" className="btn btn-outline-white btn-lg">
            Get Free Quote
          </Link>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">500+</div>
            <div className="hero-stat-label">Happy Travelers</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">50+</div>
            <div className="hero-stat-label">Destinations</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">100%</div>
            <div className="hero-stat-label">Satisfaction</div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
