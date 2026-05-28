import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [msgStatus, setMsgStatus] = useState('');
  const [isSuccess, setIsSuccess] = useState(true); // Status color control karne ke liye

  const executeEmailSubmit = (e) => {
    e.preventDefault();
    setMsgStatus('Sending... Please wait.');
    setIsSuccess(true); // Reset to default green for sending state

    emailjs.sendForm('service_3uqjwcu', 'template_qhd5ncj', form.current, 'dXz2EBEyjDKQurJ5b')
      .then(() => {
        setMsgStatus('Message Sent Successfully! 🎉');
        setIsSuccess(true);
        form.current.reset();
      }, () => {
        setMsgStatus('Failed to submit message. Please try again.');
        setIsSuccess(false); // Error ke liye red color trigger karega
      });
  };

  return (
    <div id="contact" className="content-block">
      <h2 className="block-title">Get In Touch</h2>
      
      <form ref={form} onSubmit={executeEmailSubmit} className="form-group">
        {/* Row for Name and Email */}
        <div className="form-row">
          <input type="text" name="user_name" placeholder="Your Name" className="input-field" required />
          <input type="email" name="user_email" placeholder="Your Email" className="input-field" required />
        </div>
        
        {/* Message Input Box */}
        <textarea name="message" rows="5" placeholder="Your Message" className="input-field" required style={{ resize: 'none' }}></textarea>
        
        {/* Submit Button */}
        <button type="submit" className="btn-submit-form">Send Message</button>
      </form>

      {/* Dynamic Status Message Panel */}
      {msgStatus && (
        <p style={{ 
          color: isSuccess ? '#10b981' : '#ef4444', 
          marginTop: '15px', 
          fontWeight: '600',
          fontSize: '0.95rem'
        }}>
          {msgStatus}
        </p>
      )}
    </div>
  );
};

export default Contact;