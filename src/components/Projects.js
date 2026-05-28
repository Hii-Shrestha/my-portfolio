import React from 'react';

const Projects = () => {
  // Simple and professional project list (Kept completely unchanged as requested)
  const customProjects = [
    { 
      title: "1. Skin Tone Dressing Suggestion Engine", 
      desc: "A smart web application that helps users find the best clothing colors based on their skin undertone (Warm, Cool, or Neutral). It uses React for a smooth user interface, while the Node.js/Express backend processes the color matching logic and stores custom style data securely in MongoDB.", 
      tech: "MERN STACK + COLOR THEORY API",
      github: "https://github.com/Hii-Shrestha/Skin-Tone-Based-Project" // <-- Apni link yahan dalein
    },
    { 
      title: "2. AUTOFACE - Attendance System", 
      desc: "An automated attendance platform that uses a laptop or web camera to mark attendance through facial recognition, eliminating the need for biometric hardware. It integrates the FaceAPI.js library on the React frontend and securely logs daily attendance records in a MongoDB database.", 
      tech: "MERN STACK + FACEAPI.JS",
      github: "https://github.com/Hii-Shrestha/Autoface" 
    },
    { 
      title: "3. Exam Management System", 
      desc: "A complete online examination portal where teachers can create tests and students can take exams digitally. Built with a clean Bootstrap layout, the Node.js and Express backend manages the timers, randomizes questions, and automatically calculates scores to save them in MongoDB.", 
      tech: "MERN STACK + BOOTSTRAP",
      github: "https://github.com/YOUR_USERNAME/exam-portal" // <-- Apni link yahan dalein
    }
  ];

  return (
    <div id="projects" className="content-block">
      <h2 className="block-title">Featured Projects</h2>
      
      {/* CSS Grid Layout from your stylesheet */}
      <div className="projects-grid">
        {customProjects.map((p, i) => (
          <div key={i} className="project-card">
            <div>
              <h3>{p.title}</h3>
              {/* Clean, easy-to-read description styling */}
              <p style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>{p.desc}</p>
            </div>
            
            {/* Flex container to hold the tech badge and GitHub link neatly in one line */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
              {/* Matches your .project-meta CSS class for the green tech badge */}
              <span className="project-meta">{p.tech}</span>
              
              {/* GitHub Code Link Button */}
              <a 
                href={p.github} 
                target="_blank" 
                rel="noreferrer" 
                style={{ 
                  color: '#10b981', 
                  textDecoration: 'none', 
                  fontSize: '0.85rem', 
                  fontWeight: '600',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  background: 'rgba(16, 185, 129, 0.05)',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(16, 185, 129, 0.15)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(16, 185, 129, 0.05)'; }}
              >
                Code 🔗
              </a>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;