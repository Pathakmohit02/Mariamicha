import React from 'react';
import './Footer.css';
import logo from '../../../public/logo.png'; // Assuming you have a logo.png in your public folder

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <img src={logo} alt="Maria Micha Counseling Center Logo" />
        </div>
        <nav className="footer-nav">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#articles">Articles</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#cancellations">Cancellations</a></li>
            <li><a href="#appointment">Make Appointment</a></li>
          </ul>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Maria Micha’s Counseling Center. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
