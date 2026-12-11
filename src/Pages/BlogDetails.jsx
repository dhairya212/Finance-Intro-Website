import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../Css/BlogDetails.css";

function BlogDetails() {
  const { id } = useParams();

  // =====================================
  // STATE MANAGEMENT
  // =====================================

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);

  // =====================================
  // API URL
  // =====================================

  const API_URL =
    "http://localhost/finance_intro_database-main/finance_intro_database/blog_details.php";

  const IMAGE_BASE_URL =
    "http://localhost/finance_intro_database-main/finance_intro_database/blogs_image/";

  // =====================================
  // FETCH BLOG DETAILS
  // =====================================

  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        setLoading(true);
        setError("");
        setBlog(null);
        setImageError(false);

        const response = await fetch(
          `${API_URL}?id=${encodeURIComponent(id)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || data.message || "Blog not found"
          );
        }

        // Handle API response:
        // { success: true, blog: {...} }

        const blogData = data.blog || data;

        if (!blogData || !blogData.title) {
          throw new Error("Invalid blog data received");
        }

        setBlog(blogData);
      } catch (err) {
        console.error("Blog Details Error:", err);

        setError(
          err.message || "Unable to load blog details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
  }, [id]);

  // =====================================
  // CREATE BLOG IMAGE URL
  // =====================================

  const blogImage = blog?.image
    ? blog.image.startsWith("http")
      ? blog.image
      : `${IMAGE_BASE_URL}${blog.image.replace(/^\/+/, "")}`
    : "";

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <div className="blog-not-found">
        <h2>Loading Blog...</h2>
        <p>Please wait while the blog is loading.</p>
      </div>
    );
  }

  // =====================================
  // ERROR
  // =====================================

  if (error || !blog) {
    return (
      <div className="blog-not-found">
        <h2>{error || "Blog Not Found"}</h2>

        <Link to="/blogs" className="blog-back-btn">
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  // =====================================
  // BLOG DETAILS PAGE
  // =====================================

  return (
    <div className="blog-details-container">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="blog-details-hero">

        <span className="blog-details-category">
          {blog.category}
        </span>

        <h1>{blog.title}</h1>

        <p className="blog-details-date">
          Published on {blog.date}
        </p>

      </section>

      {/* =====================================
          BLOG IMAGE
      ===================================== */}

      <div className="blog-details-image-container">

        {blogImage && !imageError ? (

          <img
            src={blogImage}
            alt={blog.title}
            className="blog-details-image"
            onLoad={() => {
              console.log("Blog image loaded successfully:", blogImage);
            }}
            onError={(e) => {
              console.error(
                "Blog image failed to load:",
                e.currentTarget.src
              );

              setImageError(true);
            }}
          />

        ) : (

          <div className="blog-image-error">
            <h3>
              {imageError
                ? "Blog image could not be loaded."
                : "No image available for this blog."}
            </h3>

            <p>
              Image filename: {blog.image || "Not provided"}
            </p>
          </div>

        )}

      </div>

      {/* =====================================
          BLOG CONTENT
      ===================================== */}

      <section className="blog-details-content">

        {/* INTRODUCTION */}

        <h2>Introduction</h2>

        <p>
          {blog.description}
        </p>

        {/* FULL BLOG CONTENT */}

        <div className="blog-full-description">

          {blog.content &&
            blog.content
              .split(/\n+/)
              .filter((paragraph) => paragraph.trim() !== "")
              .map((paragraph, index) => (

                <p key={index}>
                  {paragraph}
                </p>

              ))}

        </div>

        {/* =====================================
            CONCLUSION
        ===================================== */}

        <div className="blog-details-conclusion">

          <h2>Conclusion</h2>

          <p>
            Thank you for reading this article.
            Continue exploring our blogs to learn more
            about financial planning, investments,
            savings, and money management.
          </p>

        </div>

        {/* =====================================
            BACK BUTTON
        ===================================== */}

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