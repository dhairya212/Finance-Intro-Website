import React, { useEffect, useState } from "react";
import "../Admin_css/ManageServices.css";

const API_URL =
  "http://localhost/finance_intro_database-main/finance_intro_database/services.php";

function ManageServices() {
  const [services, setServices] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Get services from PHP API
  const fetchServices = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.success) {
        setServices(data.services || []);
      } else {
        setMessage(data.message || "Unable to load services.");
      }
    } catch (error) {
      setMessage("Cannot connect to the PHP API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update service
  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = editingId
      ? "update_service.php"
      : "services.php";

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
        setMessage(data.message || "Service saved successfully.");
        resetForm();
        fetchServices();
      } else {
        setMessage(data.message || "Unable to save service.");
      }
    } catch (error) {
      setMessage("Error connecting to the server.");
    }
  };

  // Edit service
  const handleEdit = (service) => {
    setEditingId(service.id);

    setFormData({
      title: service.title || "",
      description: service.description || "",
      image: service.image || "",
    });

    setMessage("");
  };

  // Delete service
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost/finance_intro_database-main/finance_intro_database/delete_service.php",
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
        setMessage("Service deleted successfully.");
        fetchServices();
      } else {
        setMessage(data.message || "Unable to delete service.");
      }
    } catch (error) {
      setMessage("Error connecting to the server.");
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      image: "",
    });

    setEditingId(null);
  };

  return (
    <div className="manage-services">
      <div className="manage-services-header">
        <h2>Manage Services</h2>
        <p>Add, update, and manage Dharma Fin Solution services.</p>
      </div>

      {message && <div className="services-message">{message}</div>}

      <form className="services-form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Update Service" : "Add New Service"}</h3>

        <div className="services-form-grid">
          <div className="services-form-group">
            <label>Service Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter service title"
              required
            />
          </div>

          <div className="services-form-group">
            <label>Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />
          </div>

          <div className="services-form-group services-full-width">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter service description"
              rows="5"
              required
            />
          </div>
        </div>

        <div className="services-form-actions">
          <button type="submit" className="services-save-btn">
            {editingId ? "Update Service" : "Add Service"}
          </button>

          {editingId && (
            <button
              type="button"
              className="services-cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="services-table-container">
        <h3>Service List</h3>

        {loading ? (
          <p>Loading services...</p>
        ) : (
          <table className="services-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Service Title</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {services.length === 0 ? (
                <tr>
                  <td colSpan="4">No services found.</td>
                </tr>
              ) : (
                services.map((service) => (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td>{service.title}</td>
                    <td className="services-description-cell">
                      {service.description}
                    </td>
                    <td>
                      <div className="services-action-buttons">
                        <button
                          className="services-edit-btn"
                          onClick={() => handleEdit(service)}
                        >
                          Edit
                        </button>

                        <button
                          className="services-delete-btn"
                          onClick={() => handleDelete(service.id)}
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

export default ManageServices;