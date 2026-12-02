import React from "react";
import { Link } from "react-router-dom";
import "../Css/Header.css";

function Header() {
  return (
    <header className="header">

      {/* Website Logo */}
      <div className="logo">
        <Link to="/">
          <h2>Dharma <span>Fin Solution</span></h2>
        </Link>
      </div>

      {/* Navigation Menu */}
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/whychooseus">Why Choose Us</Link>
        <Link to="/blogs">Blogs</Link>
        <Link to="/faqs">FAQs</Link>
      </nav>

      {/* Contact Button */}
      <div className="header-contact">
        <Link to="/contact" className="contact-btn">
          Contact Us
        </Link>
      </div>

    </header>
  );
}

export default Header;