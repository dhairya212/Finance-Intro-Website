
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../Css/Blogs.css";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch blogs from MySQL database using PHP API
  useEffect(() => {
    fetch(
      "http://localhost/finance_intro_database-main/finance_intro_database/blogs.php"
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch blogs");
        }

        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Invalid blog data received");
        }

        setBlogs(data);
      })
      .catch((err) => {
        console.error("Blogs Error:", err);
        setError("Unable to load blogs. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Blog image base URL
  const imageBaseURL =
    "http://localhost/finance_intro_database-main/finance_intro_database/blogs_image/";

  return (
    <div className="blogs-container">

      {/* HERO SECTION */}
      <section className="blogs-hero">
        <h1>Our Latest Blogs</h1>

        <p>
          Explore financial tips, investment ideas, and expert guidance
          to make smarter financial decisions.
        </p>
      </section>

      {/* BLOGS SECTION */}
      <section className="blogs-section">

        <div className="blogs-heading">
          <h2>Latest Articles</h2>
          <p>Learn more about managing and growing your money.</p>
        </div>

        {/* LOADING */}
        {loading && <p>Loading blogs...</p>}

        {/* ERROR */}
        {!loading && error && <p>{error}</p>}

        {/* EMPTY BLOGS */}
        {!loading && !error && blogs.length === 0 && (
          <p>No blogs available.</p>
        )}

        {/* BLOGS GRID */}
        {!loading && !error && blogs.length > 0 && (
          <div className="blogs-grid">

            {blogs.map((blog) => (

              <div className="blog-card" key={blog.blog_id}>

                {/* BLOG IMAGE */}
                <img
                  src={`${imageBaseURL}${blog.image}`}
                  alt={blog.title}
                  className="blog-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />

                <div className="blog-content">

                  {/* CATEGORY */}
                  <span className="blog-category">
                    {blog.category}
                  </span>

                  {/* DATE */}
                  <p className="blog-date">
                    {blog.date}
                  </p>

                  {/* TITLE */}
                  <h3>{blog.title}</h3>

                  {/* DESCRIPTION */}
                  <p className="blog-description">
                    {blog.description}
                  </p>

                  {/* READ MORE */}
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
        )}

      </section>

      {/* CTA SECTION */}
      <section className="blogs-cta">

        <h2>Need Financial Guidance?</h2>

        <p>
          Contact our team to discuss your financial goals.
        </p>

        <Link
          to="/contact"
          className="blog-contact-btn"
        >
          Contact Us
        </Link>

      </section>

    </div>
  );
}

export default Blogs;
