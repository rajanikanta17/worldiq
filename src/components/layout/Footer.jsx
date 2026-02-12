import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo-area">
            <Globe className="footer-logo-icon" size={28} />
            <h2>WorldIQ</h2>
          </div>
          <p>Your ultimate companion for global data, real-time weather, and timezone tracking.</p>
          <div className="social-icons">
  <a
    href="https://github.com/rajanikanta17"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <Github size={20} />
  </a>

  <a
    href="https://www.linkedin.com/in/rajanikanta-sahu/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <Linkedin size={20} />
  </a>

  <a
    href="mailto:kantarajani00000@gmail.com"
    aria-label="Email"
  >
    <Mail size={20} />
  </a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/countries">All Countries</Link></li>
            <li><Link to="/favorites">Favorites</Link></li>
            <li><Link to="/weather">Live Weather</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Tools</h3>
          <ul>
            <li><Link to="/clock">World Clock</Link></li>
            <li><Link to="/compare">Comparison</Link></li>
            <li><Link to="/currency">Currency</Link></li>
            <li><Link to="/travallist">Travel Planner</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} World IQ — An interactive global information platform.</p>
      </div>
    </footer>
  );
};

export default Footer;