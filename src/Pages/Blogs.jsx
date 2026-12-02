import React from "react";
import { Link } from "react-router-dom";
import "../Css/Blogs.css";

function Blogs() {
  const blogs = [
    {
      id: 1,
      title: "Importance of Financial Planning",
      category: "Financial Planning",
      date: "28 November 2026",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
      description:
        "Learn how financial planning helps you manage money, achieve your goals, and build a secure future."
    },
    {
      id: 2,
      title: "Smart Investment Strategies",
      category: "Investment",
      date: "25 November 2026",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600",
      description:
        "Discover smart investment strategies and learn how to make better decisions for long-term wealth creation."
    },
    {
      id: 3,
      title: "Why Insurance is Important",
      category: "Insurance",
      date: "20 November 2026",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600",
      description:
        "Understand how insurance can help protect you and your family from unexpected financial risks."
    },
    {
      id: 4,
      title: "Benefits of Mutual Funds",
      category: "Mutual Funds",
      date: "15 November 2026",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600",
      description:
        "Explore mutual funds and understand how they can help you work towards your financial goals."
    },
    {
      id: 5,
      title: "How to Save Money Every Month",
      category: "Saving Tips",
      date: "10 November 2026",
      image:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600",
      description:
        "Simple money-saving habits that can help you manage expenses and build your savings."
    },
    {
      id: 6,
      title: "Plan Your Financial Future",
      category: "Financial Tips",
      date: "05 November 2026",
      image:
        "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=600",
      description:
        "Start planning today and take practical steps towards a more secure financial future."
    }
  ];

  return (
    <div className="blogs-container">

      <section className="blogs-hero">
        <h1>Our Latest Blogs</h1>
        <p>
          Explore financial tips, investment ideas, and expert guidance
          to make smarter financial decisions.
        </p>
      </section>

      <section className="blogs-section">
        <div className="blogs-heading">
          <h2>Latest Articles</h2>
          <p>Learn more about managing and growing your money.</p>
        </div>

        <div className="blogs-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <img
                src={blog.image}
                alt={blog.title}
                className="blog-image"
              />

              <div className="blog-content">
                <span className="blog-category">
                  {blog.category}
                </span>

                <p className="blog-date">{blog.date}</p>

                <h3>{blog.title}</h3>

                <p className="blog-description">
                  {blog.description}
                </p>

                <Link
                  to={`/blogs/${blog.id}`}
                  className="blog-btn"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="blogs-cta">
        <h2>Need Financial Guidance?</h2>
        <p>
          Contact our team to discuss your financial goals.
        </p>
        <Link to="/contact" className="blog-contact-btn">
          Contact Us
        </Link>
      </section>

    </div>
  );
}

export default Blogs;