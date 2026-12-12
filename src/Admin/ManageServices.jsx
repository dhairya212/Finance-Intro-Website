
import React, { useCallback, useEffect, useState } from "react";
import "../Admin_css/ManageServices.css";

// PHP API URLs
const BASE_URL =
  "http://localhost/finance_intro_database-main/finance_intro_database";

const SERVICES_URL = `${BASE_URL}/services.php`;
const UPDATE_URL = `${BASE_URL}/update_service.php`;
const DELETE_URL = `${BASE_URL}/delete_service.php`;

function ManageServices() {
  const [services, setServices] = useState([]);

  const [formData, setFormData] = useState({
    service: "",
    title: "",
    description: "",
    icon: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // =====================================
  // FETCH SERVICES
  // =====================================
  const fetchServices = useCallback(async () => {
    try {
      const response = await fetch(SERVICES_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch services");
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setServices(data);
      } else if (data.success && Array.isArray(data.services)) {
        setServices(data.services);
      } else {
        setServices([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setMessage("Unable to fetch services.");
    }
  }, []);

  // =====================================
  // USE EFFECT
  // =====================================
  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  // =====================================
  // HANDLE INPUT CHANGE
  // =====================================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================
  // ADD / UPDATE SERVICE
  // =====================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const url = editingId ? UPDATE_URL : SERVICES_URL;

      const payload = editingId
        ? { ...formData, id: editingId }
        : formData;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setMessage(result.message || "Service saved successfully.");

        setFormData({
          service: "",
          title: "",
          description: "",
          icon: "",
        });

        setEditingId(null);

        await fetchServices();
      } else {
        setMessage(result.message || "Unable to save service.");
      }
    } catch (error) {
      console.error("Save error:", error);
      setMessage("Server error while saving service.");
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // EDIT SERVICE
  // =====================================
  const handleEdit = (service) => {
    setEditingId(service.id);

    setFormData({
      service: service.service || "",
      title: service.title || "",
      description: service.description || "",
      icon: service.icon || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================
  // DELETE SERVICE
  // =====================================
  const handleDelete = async (id) => {
    if (!id) {
      setMessage("Invalid service ID.");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setMessage("");

      const response = await fetch(DELETE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: Number(id),
        }),
      });

      const result = await response.json();

      if (result.success) {
        setMessage("Service deleted successfully.");

        setServices((previousServices) =>
          previousServices.filter(
            (service) => Number(service.id) !== Number(id)
          )
        );
      } else {
        setMessage(result.message || "Unable to delete service.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      setMessage("Server error while deleting service.");
    }
  };

  // =====================================
  // CANCEL EDIT
  // =====================================
  const handleCancel = () => {
    setEditingId(null);

    setFormData({
      service: "",
      title: "",
      description: "",
      icon: "",
    });

    setMessage("");
  };

  // =====================================
  // JSX
  // =====================================
  return (
    <div className="manage-services-container">
      <h2>{editingId ? "Edit Service" : "Add Service"}</h2>

      {message && (
        <p className="service-message">
          {message}
        </p>
      )}

      {/* SERVICE FORM */}
      <form onSubmit={handleSubmit} className="service-form">
        <input
          type="text"
          name="service"
          placeholder="Service ID (e.g. mutual-funds)"
          value={formData.service}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Service Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="icon"
          placeholder="Service Icon"
          value={formData.icon}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Service Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Please Wait..."
            : editingId
            ? "Update Service"
            : "Add Service"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </form>

      {/* SERVICE LIST */}
      <div className="service-list">
        <h2>Service List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Service Title</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {services.length > 0 ? (
              services.map((service) => (
                <tr key={service.id}>
                  <td>{service.id}</td>

                  <td>{service.title}</td>

                  <td>{service.description}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(service)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(service.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">
                  No services found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageServices;
