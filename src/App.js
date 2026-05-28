import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import FloatingActions from './components/FloatingActions';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      
      {/* Right Edge Persistent Interface Panel Box */}
      <FloatingActions />
      
      <footer style={{ textAlign: 'center', padding: '40px 0 20px 0', color: '#64748b', fontSize: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        Copyright © 2026 Shrestha Gupta. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;