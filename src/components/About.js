import React from 'react';

const About = () => {
  return (
    <div id="about">
      {/* Main About Text Block */}
      <div className="content-block">
        <h2 className="block-title">About Me</h2>
        <p className="hero-description">
          I am a Full Stack MERN Developer who loves building fast, user-friendly, and secure web applications. 
          I specialize in creating clean user interfaces with React and writing efficient backend APIs using Node.js, Express, and MongoDB. 
          Whether it's designing a database structure or connecting the front-end with the server, I focus on making things smooth and reliable.
        </p>
      </div>

      {/* Full Stack MERN Tech Badges - Clean & Minimal */}
      <div className="content-block">
        <h2 className="block-title">Technical Expertise</h2>
        <div className="m-badge-grid">
          <span className="tech-pill">MongoDB</span>
          <span className="tech-pill">Express.js</span>
          <span className="tech-pill">React.js</span>
          <span className="tech-pill">Node.js</span>
          <span className="tech-pill">REST APIs</span>
          <span className="tech-pill">JWT Auth</span>
        </div>
      </div>
    </div>
  );
};

export default About;