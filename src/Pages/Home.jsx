import React from "react";
import { Link } from "react-router-dom";
import "../Css/Home.css";
import services from "../Data/Servicesdata";

function Home() {

  const benefits = [
    "Professional financial guidance",
    "Solutions based on your goals",
    "Transparent communication",
    "Customer-focused support"
  ];

  return (
    <div className="home-container">

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-tag">
            YOUR FINANCIAL FUTURE STARTS HERE
          </span>

          <h1>
            Build Your Wealth
            <span> Secure Your Future</span>
          </h1>

          <p>
            Welcome to Karma Financial Solutions. We help you
            understand financial planning, investment
            opportunities, insurance and mutual funds.
            Take the next step towards your financial goals.
          </p>

          <div className="hero-buttons">

            <Link to="/services" className="primary-btn">
              Explore Services
            </Link>

            <Link to="/contact" className="secondary-btn">
              Contact Us
            </Link>

            <Link to="/emi-calculator" className="secondary-btn">
              EMI Calculator
            </Link>

          </div>

          <div className="hero-trust">
            <span>✓ Customer-focused service</span>
            <span>✓ Financial guidance</span>
          </div>

        </div>

        <div className="hero-image">

          <div className="finance-card">

            <div className="finance-card-top">
              <span>Financial Growth</span>
              <span className="growth-icon">↗</span>
            </div>

            <div className="growth-number">
              Plan Your Future
            </div>

            <p>Make informed financial decisions</p>

            <div className="chart-bars">
              <div style={{height: "35%"}}></div>
              <div style={{height: "50%"}}></div>
              <div style={{height: "42%"}}></div>
              <div style={{height: "70%"}}></div>
              <div style={{height: "60%"}}></div>
              <div style={{height: "90%"}}></div>
              <div style={{height: "78%"}}></div>
            </div>

            <div className="chart-footer">
              <span>Plan</span>
              <span>Invest</span>
              <span>Grow</span>
            </div>

          </div>

          <div className="floating-icon">₹</div>

        </div>

      </section>


      {/* INTRODUCTION SECTION */}

      <section className="intro-section">

        <div className="section-heading">

          <span>ABOUT OUR COMPANY</span>

          <h2>Welcome to Karma Financial Solutions</h2>

          <p>
            Your trusted destination for understanding
            financial planning and wealth management.
            We aim to make financial knowledge easier
            and more accessible.
          </p>

        </div>

        <Link to="/about" className="learn-btn">
          Learn More About Us →
        </Link>

      </section>


      {/* SERVICES SECTION */}

      <section className="services-section">

        <div className="section-heading">

          <span>OUR SERVICES</span>

          <h2>What We Do</h2>

          <p>
            Explore our financial services designed to
            support your financial journey.
          </p>

        </div>

        <div className="services-grid">

          {services.map((service) => (

            <div className="service-card" key={service.id}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-card-buttons">

                <Link
                  to={`/services/${service.id}`}
                  className="service-learn-btn"
                >
                  Learn More →
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="service-enquire-btn"
                >
                  Enquire Now
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* WHY CHOOSE US SECTION */}

      <section className="why-section">

        <div className="why-content">

          <span>WHY CHOOSE US</span>

          <h2>Your Goals Matter to Us</h2>

          <p>
            We believe that understanding your financial
            options is the first step towards making
            confident decisions.
          </p>

          <ul>

            {benefits.map((benefit, index) => (

              <li key={index}>
                <span>✓</span> {benefit}
              </li>

            ))}

          </ul>

          <Link to="/whychooseus" className="primary-btn">
            Discover More
          </Link>

        </div>

        <div className="why-box">

          <div className="why-box-icon">💼</div>

          <h3>Plan Today</h3>

          <p>
            Take thoughtful steps towards tomorrow's
            financial goals.
          </p>

        </div>

      </section>


      {/* CALL TO ACTION */}

      <section className="cta-section">

        <h2>Ready to Plan Your Financial Future?</h2>

        <p>
          Connect with Karma Financial Solutions and explore
          financial options that match your goals.
        </p>

        <Link to="/contact" className="cta-btn">
          Get In Touch →
        </Link>

      </section>


      {/* JOIN FINANCIAL NETWORK SECTION */}

      <section className="join-network-section">

        <h2>
          🤝 Join the Karma Financial Network 🤝
        </h2>

        <p>
          Be part of a growing legacy of financial empowerment.
        </p>

        <p>
          Start your journey with Karma Fin Solution and help
          others grow their wealth confidently.
        </p>

      </section>


      {/* TRUSTED PARTNERS SECTION */}

      <section className="trusted-partners-section">

        <div className="section-heading">

          <h2>Our Trusted Partners</h2>

        </div>

        <div className="partners-container">

          <div className="partner-logo">
            <img
              src="/tata-logo.jpg"
              alt="TATA AIA Life Insurance"
            />
          </div>

          <div className="partner-logo">
            <img
              src="/policybazaar-log.jpg"
              alt="Policybazaar"
            />
          </div>

          <div className="partner-logo">
            <img
              src="/Angel-One-logo.jpg"
              alt="Angel One"
            />
          </div>

          <div className="partner-logo">
            <img
              src="/iifl-logo.jpg"
              alt="IIFL Finance"
            />
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;