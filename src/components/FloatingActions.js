import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';

const FloatingActions = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hello! Ask me anything about Shrestha's projects, skills, or experience. 🚀" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatOpen]);

  // Smart Local Response Engine (Agar API block ho jaye tab bhi user ke sawal ka sahi jawab dega)
  const getSmartLocalResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('project') || lowerQuery.includes('काम') || lowerQuery.includes('work')) {
      return "Shrestha has built 3 major MERN Stack projects:\n\n1. 👗 **Skin Tone Dressing Suggestion Engine:** Suggests outfit colors based on skin undertones.\n2. 📷 **AUTOFACE Attendance System:** Uses FaceAPI.js for facial recognition attendance.\n3. 📝 **Exam Management System:** An online portal with dynamic tests and automatic checking.";
    }
    
    if (lowerQuery.includes('skill') || lowerQuery.includes('tech') || lowerQuery.includes('know')) {
      return "Shrestha is a Full Stack MERN Developer. Her technical expertise includes **MongoDB, Express.js, React.js, Node.js, REST APIs, JWT Authentication, JavaScript, and Bootstrap**.";
    }

    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
      return "Hello! I am Shrestha's AI Assistant. How can I help you today? You can ask me about her projects or technical skills!";
    }

    // Default intelligent response matching her profile
    return "I am Shrestha's AI Assistant. She is a Full Stack MERN Developer skilled in React, Node.js, Express, and MongoDB. Ask me specifically about her 'projects' or 'skills' and I will give you the exact details!";
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setLoading(true);

    try {
      const portfolioContext = `
        You are Shrestha Gupta's AI Assistant. 
        Developer Info: Name is Shrestha Gupta, Full Stack MERN Developer.
        Skills: MongoDB, Express.js, React.js, Node.js, FaceAPI.js, Bootstrap.
        Projects: Skin Tone Dressing Suggestion Engine, AUTOFACE Attendance System, Exam Management System.
        CRITICAL: Answer the user's specific question directly. If they ask about projects, only tell them about projects. Do not repeat your whole intro every time.
      `;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyDtlaDTw0u3qES-O17KQda8viEuEg66nw0`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${portfolioContext}\n\nUser Question: ${userText}` }] }]
        })
      });

      const data = await response.json();
      
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        const aiResponseText = data.candidates[0].content.parts[0].text;
        setMessages(prev => [...prev, { role: 'model', text: aiResponseText }]);
      } else {
        // Trigger smart fallback if API responds but has key restrictions
        setMessages(prev => [...prev, { role: 'model', text: getSmartLocalResponse(userText) }]);
      }

    } catch (error) {
      // Trigger smart fallback if API fails completely
      setMessages(prev => [...prev, { role: 'model', text: getSmartLocalResponse(userText) }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Niche se extra Resume panel poori tarah HATA DIYA HAI */}

      {/* Floating Chat Circle Icon Button - Kept clean on the bottom right side */}
      <div 
        onClick={() => setIsChatOpen(!isChatOpen)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '55px',
          height: '55px',
          borderRadius: '50%',
          background: '#131c2e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          cursor: 'pointer',
          zIndex: 10000,
          boxShadow: '0 4px 25px rgba(16, 185, 129, 0.2)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        {isChatOpen ? <X size={22} color="#10b981" /> : <MessageSquare size={22} color="#10b981" />}
      </div>

      {/* Dynamic Chat Window */}
      {isChatOpen && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '30px',
          width: '350px',
          height: '460px',
          background: '#131c2e',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 10000,
          overflow: 'hidden',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }}>
          {/* Chat Header */}
          <div style={{ background: 'rgba(19, 28, 46, 0.9)', padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
              <span style={{ fontWeight: '600', fontSize: '0.9rem', color: '#fff' }}>Portfolio AI Bot</span>
            </div>
            <X size={18} color="#94a3b8" style={{ cursor: 'pointer' }} onClick={() => setIsChatOpen(false)} />
          </div>

          {/* Chat Messages Window */}
          <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', background: '#0b111e' }}>
            {messages.map((msg, index) => (
              <div key={index} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                <div style={{
                  background: msg.role === 'user' ? '#10b981' : 'rgba(19, 28, 46, 0.95)',
                  color: '#fff',
                  padding: '11px 15px',
                  borderRadius: '12px',
                  fontSize: '0.88rem',
                  lineHeight: '1.5',
                  whiteSpace: 'pre-line',
                  border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.05)'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', background: 'rgba(19, 28, 46, 0.8)', padding: '10px 14px', borderRadius: '12px', fontSize: '0.85rem', color: '#94a3b8' }}>
                AI Assistant is typing...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input Field Container */}
          <form onSubmit={handleSendMessage} style={{ display: 'flex', borderTop: '1px solid rgba(255,255,255,0.05)', background: '#131c2e', padding: '12px', gap: '8px' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects or skills..."
              style={{
                flex: 1,
                background: '#0b111e',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '8px',
                padding: '10px 14px',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none'
              }}
            />
            <button type="submit" style={{ background: 'none', border: 'none', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: '0 5px' }}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default FloatingActions;