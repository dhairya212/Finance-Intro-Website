import React, { useState } from "react";
import "../Css/Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting Dharma Fin Solution!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-container">

      {/* HERO SECTION */}

      <section className="contact-hero">

        <span>GET IN TOUCH</span>

        <h1>Contact Us</h1>

        <p>
          Have questions about financial planning,
          investments or insurance? We are here to help.
        </p>

      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section">

        {/* CONTACT INFORMATION */}

        <div className="contact-info">

          <h2>Let's Connect</h2>

          <p>
            Contact Dharma Fin Solution to learn
            more about our financial services.
          </p>

          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <h3>Our Location</h3>
              <p>Vadodara, Gujarat, India</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div>
              <h3>Email Address</h3>
              <p>info@dharmafin.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div>
              <h3>Phone Number</h3>
              <p>+91 9429424019, +91 9825098250</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">🕒</div>
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
            </div>
          </div>

        </div>

        {/* CONTACT FORM */}

        <div className="contact-form-box">

          <h2>Send Us a Message</h2>

          <p>
            Fill out the form below and we will
            get back to you.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message →
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;