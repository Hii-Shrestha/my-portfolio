import React, { useState } from 'react';

const Navbar = () => {
  // Mobile drawer open/close switch control state
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      
      {/* 1. Brand Logo Area (Matches your .logo-mern class natively) */}
      <div className="logo-mern">
        💻 Shrestha Gupta
      </div>

      {/* 2. Interactive Mobile Hamburger Trigger Button (Shows up on mobile screens) */}
      <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
        <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
        <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
      </div>

      {/* 3. Main Container for Links and Social Action Panels */}
      <div className={`nav-container ${isMenuOpen ? 'mobile-active' : ''}`}>
        
        {/* Navigation Core Anchors */}
        <div className="nav-links">
          <a href="#home" className="active" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>

        {/* Dynamic Sleek Divider Line (Controlled automatically via CSS viewports) */}
        <div className="nav-divider"></div>

        {/* Social Link Button Wrapper Pack */}
        <div className="social-actions">
          {/* LinkedIn Action Button */}
          <a 
            href="https://www.linkedin.com/in/shrestha-gupta-182a532a4/" 
            target="_blank" 
            rel="noreferrer" 
            className="social-btn linkedin-btn"
          >
            LinkedIn ↗
          </a>

          {/* GitHub Action Button */}
          <a 
            href="https://github.com/Hii-Shrestha" 
            target="_blank" 
            rel="noreferrer" 
            className="social-btn github-btn"
          >
            GitHub ↗
          </a>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;