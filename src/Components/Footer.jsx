import React from "react";
import { Link } from "react-router-dom";
import "../Css/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-box">
          <h2>Dharma <span>Fin Solution</span></h2>

          <p>
            Your trusted destination for financial
            planning, investment guidance, insurance
            and mutual fund information.
          </p>

          <div className="footer-social">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/whychooseus">Why Choose Us</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Our Services */}
        <div className="footer-box">
          <h3>Our Services</h3>

          <ul>
            <li><Link to="/services">Financial Planning</Link></li>
            <li><Link to="/services">Investment Advisory</Link></li>
            <li><Link to="/services">Insurance Coverage</Link></li>
            <li><Link to="/services">Mutual Funds</Link></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-box">
          <h3>Contact Information</h3>

          <p>📍 India</p>
          <p>📞 Phone:-9429424019,7984384365</p>
          <p>✉️ E-mail:-info@dharmafin.com</p>
          <p>🕒 Monday - Saturday</p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          {new Date().getFullYear()} Dharma Fin Solution.
          All Rights Reserved.
        </p>

        <p>Thank you for visiting our website.</p>
      </div>

    </footer>
  );
}

export default Footer;