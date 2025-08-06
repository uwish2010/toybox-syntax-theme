import React from "react";
import "./Homepage.css";


// HeroSection component
function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            FIND CLOTHES THAT<br />
            MATCHES YOUR STYLE
          </h1>
          
          <p className="hero-description">
            Browse through our diverse range of meticulously crafted garments, designed 
            to bring out your individuality and cater to your sense of style.
          </p>
          
          <button className="hero-cta">
            Shop Now
          </button>
          
          {/* Stats */}
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">200+</div>
              <div className="stat-label">International Brands</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">2,000+</div>
              <div className="stat-label">High-Quality Products</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">30,000+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
          </div>
        </div>
        
        {/* Right side - Models Image */}
        <div className="hero-image">
          <img 
            src="/Heroimage.png" 
            alt="Fashion models wearing stylish clothing" 
            className="models-image"
          />
        </div>
        
        {/* Background decorative elements */}
        <div className="hero-decoration">
          <div className="sparkle sparkle-1"></div>
          <div className="sparkle sparkle-2"></div>
          <div className="sparkle sparkle-3"></div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;