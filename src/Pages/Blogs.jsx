
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../Css/Blogs.css";

function Blogs() {
  // =====================================
  // STATE MANAGEMENT
  // =====================================

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================
  // API URL
  // =====================================

  const API_URL =
    "http://localhost/finance_intro_database-main/finance_intro_database/blogs.php";

  const imageBaseURL =
    "http://localhost/finance_intro_database-main/finance_intro_database/blogs_image/";

  // =====================================
  // FETCH BLOGS FROM DATABASE
  // =====================================

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(
            `HTTP Error: ${response.status}`
          );
        }

        const data = await response.json();

        // PHP API returns { success: true, blogs: [] }
        if (
          data.success === true &&
          Array.isArray(data.blogs)
        ) {
          setBlogs(data.blogs);
        } else {
          throw new Error(
            data.message || "Invalid blog data received"
          );
        }
      } catch (err) {
        console.error("Blogs Fetch Error:", err);

        setError(
          "Unable to load blogs. Please check your XAMPP server and PHP API."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // =====================================
  // RETURN JSX
  // =====================================

  return (
    <div className="blogs-container">

      {/* HERO SECTION */}

      <section className="blogs-hero">
        <h1>Our Latest Blogs</h1>

        <p>
          Explore financial tips, investment ideas,
          and expert guidance to make smarter
          financial decisions.
        </p>
      </section>

      {/* BLOGS SECTION */}

      <section className="blogs-section">

        <div className="blogs-heading">
          <h2>Latest Articles</h2>

          <p>
            Learn more about managing and growing your money.
          </p>
        </div>

        {/* LOADING */}

        {loading && (
          <p className="blogs-loading">
            Loading blogs...
          </p>
        )}

        {/* ERROR */}

        {!loading && error && (
          <p className="blogs-error">
            {error}
          </p>
        )}

        {/* EMPTY BLOGS */}

        {!loading && !error && blogs.length === 0 && (
          <p className="blogs-empty">
            No blogs available.
          </p>
        )}

        {/* BLOGS GRID */}

        {!loading && !error && blogs.length > 0 && (
          <div className="blogs-grid">

            {blogs.map((blog) => (

              <div
                className="blog-card"
                key={blog.id || blog.blog_id}
              >

                {/* BLOG IMAGE */}

                {blog.image && (
                  <img
                    src={`${imageBaseURL}${blog.image}`}
                    alt={blog.title || "Blog image"}
                    className="blog-image"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}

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

                  <h3>
                    {blog.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="blog-description">
                    {blog.description}
                  </p>

                  {/* READ MORE */}

                  <Link
                    to={`/blogs/${blog.id || blog.blog_id}`}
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