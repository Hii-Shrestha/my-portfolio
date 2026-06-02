import React from 'react';
import myPhoto from '../images/my-avatar.jpg';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      {/* Left Text Block */}
      <div className="hero-left">
        {/* 'developer-name' ko badal kar 'developer-tag' kiya */}
        <div className="developer-tag">Hi, I'm Shrestha Gupta</div>
        <h1 className="hero-title">
          Building Robust MERN Stack Systems & Scalable Web Architectures
        </h1>
        <p className="hero-description">
          Specialized in anchoring robust databases with MongoDB, executing secure server routing via Express & Node.js, and mapping intuitive dynamic browser states using React.
        </p>
        <a href="/my-resume.pdf" download="Shrestha_Resume.pdf" className="btn-download-main">
          DOWNLOAD MY RESUME 📥
        </a>
      </div>

      {/* Right Parallel Image Box */}
      <div className="hero-right">
        {/* 'avatar-container' ko badal kar 'avatar-frame' kiya */}
        <div className="avatar-frame">
          <img src={myPhoto} alt="Shrestha Gupta Profile" />
        </div>
      </div>
    </section>
  );
};

export default Hero;