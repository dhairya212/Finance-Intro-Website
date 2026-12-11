
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../Css/BlogDetails.css";

function BlogDetails() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch selected blog details from MySQL database
  useEffect(() => {
    fetch(
      `http://localhost/finance_intro_database-main/finance_intro_database/blog_details.php?id=${encodeURIComponent(id)}`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Blog not found");
        }

        return response.json();
      })
      .then((data) => {
        if (data.error) {
          throw new Error(data.error);
        }

        setBlog(data);
      })
      .catch((err) => {
        console.error("Blog Details Error:", err);
        setError("Unable to load blog details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  // Image folder location
  const imageBaseURL =
    "http://localhost/finance_intro_database-main/finance_intro_database/blogs_image/";

  // Loading
  if (loading) {
    return (
      <div className="blog-not-found">
        <h2>Loading Blog...</h2>
      </div>
    );
  }

  // Blog not found
  if (error || !blog) {
    return (
      <div className="blog-not-found">
        <h2>{error || "Blog Not Found"}</h2>

        <Link to="/blogs">
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="blog-details-container">

      {/* BLOG HERO */}
      <section className="blog-details-hero">

        <span className="blog-details-category">
          {blog.category}
        </span>

        <h1>{blog.title}</h1>

        <p className="blog-details-date">
          Published on {blog.date}
        </p>

      </section>

      {/* BLOG IMAGE */}
      <div className="blog-details-image-container">

        <img
          src={`${imageBaseURL}${blog.image}`}
          alt={blog.title}
          className="blog-details-image"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />

      </div>

      {/* BLOG FULL CONTENT */}
      <section className="blog-details-content">

        {/* INTRODUCTION */}
        <h2>Introduction</h2>

        <p>
          {blog.description}
        </p>

        {/* DETAILED CONTENT */}
        <div className="blog-full-description">

          {blog.content &&
            blog.content.split("\n").map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}

        </div>

        {/* CONCLUSION */}
        <div className="blog-details-conclusion">

          <h2>Conclusion</h2>

          <p>
            Thank you for reading this article.
            Continue exploring our blogs to learn more
            about financial planning, investments, savings,
            and money management.
          </p>

        </div>

        {/* BACK BUTTON */}
        <Link
          to="/blogs"
          className="blog-back-btn"
        >
          ← Back to Blogs
        </Link>

      </section>

    </div>
  );
}

export default BlogDetails;
