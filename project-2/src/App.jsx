import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      
      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Welcome to My Demo Website</h2>
          <p>This is a demo website built with React to showcase basic components and structure.</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>
      
      <section id="about" className="about-us">
        <div className="container">
          <h2>About Us</h2>
          <p>We are a demo company that creates amazing websites using React. Our mission is to provide high-quality web solutions that are both functional and beautiful.</p>
          <div className="features">
            <div className="feature">
              <h3>Modern Design</h3>
              <p>We use the latest design trends to create stunning websites.</p>
            </div>
            <div className="feature">
              <h3>Responsive</h3>
              <p>Our websites work perfectly on all devices and screen sizes.</p>
            </div>
            <div className="feature">
              <h3>Fast Performance</h3>
              <p>Optimized code ensures your website loads quickly.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section id="contact" className="contact-us">
        <div className="container">
          <h2>Contact Us</h2>
          <p>Get in touch with us for any inquiries or questions.</p>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-button">Send Message</button>
          </form>
        </div>
      </section>
      
      <Footer />
      
    </div>
  );
}

export default App;