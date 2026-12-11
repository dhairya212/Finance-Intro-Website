import React, { useEffect, useState } from "react";
import "../Admin_css/ManageBlogs.css";

const API_URL =
  "http://localhost/finance_intro_database-main/finance_intro_database/blogs.php";

function ManageBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch all blogs from PHP API
  const fetchBlogs = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.success) {
        setBlogs(data.blogs || []);
      } else {
        setMessage(data.message || "Unable to load blogs.");
      }
    } catch (error) {
      setMessage("Cannot connect to the PHP API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update blog
  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = editingId
      ? "update_blog.php"
      : "blogs.php";

    const payload = editingId
      ? { ...formData, id: editingId }
      : formData;

    try {
      const response = await fetch(
        `http://localhost/finance_intro_database-main/finance_intro_database/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (data.success) {
        setMessage(data.message || "Blog saved successfully.");
        resetForm();
        fetchBlogs();
      } else {
        setMessage(data.message || "Unable to save blog.");
      }
    } catch (error) {
      setMessage("Error connecting to the server.");
    }
  };

  // Load blog details into form for editing
  const handleEdit = (blog) => {
    setEditingId(blog.id);

    setFormData({
      title: blog.title || "",
      category: blog.category || "",
      description: blog.description || "",
      image: blog.image || "",
    });

    setMessage("");
  };

  // Delete blog
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost/finance_intro_database-main/finance_intro_database/delete_blog.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setMessage("Blog deleted successfully.");
        fetchBlogs();
      } else {
        setMessage(data.message || "Unable to delete blog.");
      }
    } catch (error) {
      setMessage("Error connecting to the server.");
    }
  };

  // Clear form
  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      image: "",
    });

    setEditingId(null);
  };

  return (
    <div className="manage-blogs">
      <div className="manage-blogs-header">
        <h2>Manage Blogs</h2>
        <p>Add, update, and manage website blog posts.</p>
      </div>

      {message && <div className="blogs-message">{message}</div>}

      <form className="blogs-form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Update Blog" : "Add New Blog"}</h3>

        <div className="blogs-form-grid">
          <div className="blogs-form-group">
            <label>Blog Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              required
            />
          </div>

          <div className="blogs-form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Enter category"
              required
            />
          </div>

          <div className="blogs-form-group blogs-full-width">
            <label>Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />
          </div>

          <div className="blogs-form-group blogs-full-width">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter blog description"
              rows="5"
              required
            />
          </div>
        </div>

        <div className="blogs-form-actions">
          <button type="submit" className="blogs-save-btn">
            {editingId ? "Update Blog" : "Add Blog"}
          </button>

          {editingId && (
            <button
              type="button"
              className="blogs-cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="blogs-table-container">
        <h3>Blog List</h3>

        {loading ? (
          <p>Loading blogs...</p>
        ) : (
          <table className="blogs-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {blogs.length === 0 ? (
                <tr>
                  <td colSpan="5">No blogs found.</td>
                </tr>
              ) : (
                blogs.map((blog) => (
                  <tr key={blog.id}>
                    <td>{blog.id}</td>
                    <td>{blog.title}</td>
                    <td>{blog.category}</td>
                    <td className="blogs-description-cell">
                      {blog.description}
                    </td>
                    <td>
                      <div className="blogs-action-buttons">
                        <button
                          className="blogs-edit-btn"
                          onClick={() => handleEdit(blog)}
                        >
                          Edit
                        </button>

                        <button
                          className="blogs-delete-btn"
                          onClick={() => handleDelete(blog.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ManageBlogs;