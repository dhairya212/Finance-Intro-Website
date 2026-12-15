
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../Css/Services.css";

// =====================================
// API URL
// =====================================

const API_URL =
  "http://localhost/finance_intro_database-main/finance_intro_database/services.php";

function Services() {
  // =====================================
  // STATE MANAGEMENT
  // =====================================

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================
  // FETCH SERVICES FROM DATABASE
  // =====================================

  const fetchServices = async () => {
    setLoading(true);
    setError("");

<<<<<<< HEAD
    try {
      const response = await fetch(API_URL);
=======
    const fetchServices = async () => {

      try {

        const response = await fetch(
          "http://localhost/finance_backend/services.php"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }

        const data = await response.json();

        if (data.success && Array.isArray(data.services)) {

          setServices(data.services);

        } else {

          setError(data.message || "Unable to load services");

        }

      } catch (err) {

        console.error("Services Fetch Error:", err);

        setError(
          "Unable to load services. Please check your server connection."
        );

      } finally {

        setLoading(false);
>>>>>>> 2002bdd43562b128e0c2ebcdc8a0b21f0e397e12

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.json();

      if (data.success && Array.isArray(data.services)) {
        setServices(data.services);
      } else {
        setServices([]);
        setError(data.message || "Unable to load services.");
      }
    } catch (err) {
      console.error("Services Fetch Error:", err);

      setError(
        "Unable to connect to the server. Please check your XAMPP Apache server."
      );

      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // USE EFFECT
  // =====================================

  useEffect(() => {
    fetchServices();
  }, []);

  // =====================================
  // WHY CHOOSE US BENEFITS
  // =====================================

  const benefits = [
    "Customer-focused approach",
    "Easy-to-understand financial information",
    "Transparent communication",
    "Goal-oriented financial awareness",
    "Professional and responsible guidance",
    "Long-term financial planning",
  ];

  // =====================================
  // RETURN JSX
  // =====================================

  return (
    <div className="services-container">
      {/* HERO SECTION */}

      <section className="services-hero">
        <div className="services-hero-content">
          <span>OUR FINANCIAL SERVICES</span>

          <h1>
            Financial Solutions
            <strong> For Your Future</strong>
          </h1>

          <p>
<<<<<<< HEAD
            Explore financial planning, investment
            advisory, insurance coverage and mutual
            fund information with Karma Financial Solutions.
=======
            Explore financial planning, investment advisory, insurance
            coverage and mutual fund information with Dharma Fin Solution.
>>>>>>> dcfa8eef4f46e00f3cecd3da9429d510054103f1
          </p>

          <Link to="/contact" className="services-hero-btn">
            Contact Us →
          </Link>
        </div>

        <div className="services-hero-card">
          <div className="services-hero-icon">💼</div>

          <h2>Plan Your Financial Future</h2>

          <p>
            Understand your options. Make informed decisions. Plan for
            tomorrow.
          </p>
        </div>
      </section>

      {/* SERVICES INTRODUCTION */}

      <section className="services-intro">
        <span>WHAT WE OFFER</span>

        <h2>Our Financial Services</h2>

        <p>
          We aim to make financial concepts easier to understand and help
          you explore options that support your financial goals.
        </p>
      </section>

      {/* SERVICES CARDS */}

      <section className="services-list">
        {/* LOADING MESSAGE */}

        {loading && (
          <p className="services-loading">
            Loading services...
          </p>
        )}

        {/* ERROR MESSAGE */}

        {!loading && error && (
          <div className="services-error">
            <p>{error}</p>

            <button
              type="button"
              onClick={fetchServices}
              className="services-retry-btn"
            >
              Try Again
            </button>
          </div>
        )}

        {/* SERVICES GRID */}

        {!loading && !error && services.length > 0 && (
          <div className="services-grid">
            {services.map((service) => (
              <div className="services-card" key={service.id}>
                {/* SERVICE ICON */}

                <div className="services-icon">
                  {service.icon || "💼"}
                </div>

                {/* SERVICE TITLE */}

                <h3>{service.title}</h3>

                {/* SERVICE DESCRIPTION */}

                <p>{service.description}</p>

                {/* SERVICE FEATURES */}

                <h4>What You Can Explore</h4>

                <ul>
                  {(Array.isArray(service.features)
                    ? service.features
                    : typeof service.features === "string"
                    ? service.features
                        .split(",")
                        .map((feature) => feature.trim())
                        .filter(Boolean)
                    : []
                  ).map((feature, index) => (
                    <li key={`${service.id}-feature-${index}`}>
                      <span>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* SERVICE BUTTONS */}

                <div className="services-card-buttons">
                  <Link
                    to={`/services/${service.service}`}
                    className="services-learn-btn"
                  >
                    Learn More →
                  </Link>

                  <Link
                    to={`/contact?service=${encodeURIComponent(
                      service.title
                    )}`}
                    className="services-enquire-btn"
                  >
                    Enquire Now →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* NO SERVICES MESSAGE */}

        {!loading && !error && services.length === 0 && (
          <p className="services-error">
            No services found in the database.
          </p>
        )}
      </section>

      {/* WHY CHOOSE US */}

      <section className="services-benefits">
        <div className="benefits-content">
<<<<<<< HEAD

          <span>WHY Karma Financial Solutions</span>
=======
          <span>WHY DHARMA FIN SOLUTION</span>
>>>>>>> dcfa8eef4f46e00f3cecd3da9429d510054103f1

          <h2>
            Helping You Make Informed Financial Decisions
          </h2>

          <p>
            We believe financial awareness and thoughtful planning can help
            people understand their financial opportunities.
          </p>

          <ul>
            {benefits.map((benefit, index) => (
              <li key={`benefit-${index}`}>
                <span>✓</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="benefits-card">
          <div className="benefits-icon">🎯</div>

          <h3>Your Goals Matter</h3>

          <p>
            Start with knowledge, understand your financial choices and
            plan your next step.
          </p>
        </div>
      </section>

      {/* CTA SECTION */}

      <section className="services-cta">
        <h2>Ready to Explore Your Financial Options?</h2>

        <p>
<<<<<<< HEAD
          Connect with Karma Financial Solutions
          to learn more about our services.
=======
          Connect with Dharma Fin Solution to learn more about our
          services.
>>>>>>> dcfa8eef4f46e00f3cecd3da9429d510054103f1
        </p>

        <Link to="/contact" className="services-cta-btn">
          Get In Touch →
        </Link>
      </section>
    </div>
  );
}

export default Services;
