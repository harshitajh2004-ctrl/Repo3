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
          <p className="intro">Hi, I am</p>
          <h2>Harshita</h2>
          <div className="title-wrapper">
            <span className="line"></span>
            <p className="description">Crafting exceptional digital experiences through code and design.</p>
            <span className="line"></span>
          </div>
          <a href="#about" className="cta-button">Explore My Work</a>
        </div>
      </section>
      
      <section id="about" className="about-me">
        <div className="container">
          <div className="section-title">
            <h2>About Me</h2>
            <div className="underline"></div>
          </div>
          <p className="about-text">
            I am a passionate developer dedicated to building high-quality web solutions that are both functional and visually stunning. With expertise in modern frameworks like React, I focus on creating seamless user experiences.
          </p>
          <div className="features">
            <div className="feature">
              <div className="feature-icon">✨</div>
              <h3>Modern UI/UX</h3>
              <p>Designing interfaces that are intuitive, accessible, and aesthetically pleasing.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Ensuring every project looks perfect on smartphones, tablets, and desktops.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h3>Optimization</h3>
              <p>Writing clean, efficient code to deliver lightning-fast performance.</p>
            </div>
          </div>
        </div>
      </section>
      
      <section id="contact" className="contact-me">
        <div className="container">
          <div className="section-title">
            <h2>Get In Touch</h2>
            <div className="underline"></div>
          </div>
          <p className="contact-text">Have a project in mind? Let's build something amazing together.</p>
          <form className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <input type="text" id="name" name="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" id="email" name="email" placeholder="Your Email" required />
              </div>
            </div>
            <div className="form-group">
              <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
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