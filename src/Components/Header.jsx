
import React from "react";
import { Link } from "react-router-dom";
import "../Css/Header.css";

function Header() {
  return (
    <header className="dharma-header">
      <div className="dharma-header-container">

        <Link to="/" className="dharma-logo">
          <img
            src="/logo2222.jpg.webp"
            alt="Dharma Fin Solution Logo"
            className="dharma-logo-img"
          />
        </Link>

        {/* Navigation */}
        <nav className="dharma-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/whychooseus">Why Choose Us</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/faqs">FAQs</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>

        {/* Button */}
        <Link to="/contact" className="dharma-header-btn">
          Get Started →
        </Link>

      </div>
    </header>
  );
}

export default Header;
