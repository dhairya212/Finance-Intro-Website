
import React, { useEffect, useState } from "react";
import "../Admin_css/ContactMessages.css";

function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // PHP API URLs
  const API_URL =
    "http://localhost/finance_intro_database-main/finance_intro_database/contact_messages.php";

  const DELETE_URL =
    "http://localhost/finance_intro_database-main/finance_intro_database/delete_contact.php";

  // =====================================
  // FETCH CONTACT MESSAGES
  // =====================================

  const fetchMessages = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMessages(data.messages || []);
      } else {
        setError(data.message || "Unable to load messages.");
      }
    } catch (err) {
      console.error("Fetch Messages Error:", err);

      setError(
        "Unable to connect to server. Please check XAMPP."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load messages when component opens
  useEffect(() => {
    fetchMessages();
  }, []);

  // =====================================
  // DELETE CONTACT MESSAGE
  // =====================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(DELETE_URL, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: id,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Message deleted successfully!");

        fetchMessages();
      } else {
        alert(data.message || "Unable to delete message.");
      }
    } catch (err) {
      console.error("Delete Message Error:", err);

      alert("Server connection failed.");
    }
  };

  // =====================================
  // SEARCH MESSAGES
  // =====================================

  const filteredMessages = messages.filter((message) => {
    const searchText = search.toLowerCase();

    return (
      String(message.name || "")
        .toLowerCase()
        .includes(searchText) ||

      String(message.email || "")
        .toLowerCase()
        .includes(searchText) ||

      String(message.phone || "")
        .toLowerCase()
        .includes(searchText) ||

      String(message.service || "")
        .toLowerCase()
        .includes(searchText) ||

      String(message.message || "")
        .toLowerCase()
        .includes(searchText)
    );
  });

  // =====================================
  // PAGE UI
  // =====================================

  return (
    <div className="contact-messages-page">

      {/* PAGE HEADER */}
      <div className="contact-messages-header">

        <div>
          <h2>Contact Messages</h2>

          <p>
            Manage messages received from website visitors.
          </p>
        </div>

        <button
          className="contact-refresh-btn"
          onClick={fetchMessages}
          disabled={loading}
        >
          {loading ? "Loading..." : "↻ Refresh"}
        </button>

      </div>

      {/* MESSAGE SUMMARY */}
      <div className="contact-summary-card">

        <div className="contact-summary-icon">
          📩
        </div>

        <div>
          <h3>{messages.length}</h3>

          <p>Total Messages</p>
        </div>

      </div>

      {/* SEARCH */}
      <div className="contact-search-box">

        <input
          type="text"
          placeholder="Search by name, email, phone, service..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="contact-error">
          {error}
        </div>
      )}

      {/* LOADING */}
      {loading ? (
        <div className="contact-loading">
          Loading contact messages...
        </div>
      ) : (

        <div className="contact-table-container">

          <table className="contact-messages-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Service</th>
                <th>Message</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredMessages.length > 0 ? (

                filteredMessages.map((message) => (

                  <tr key={message.id}>

                    <td>{message.id}</td>

                    <td className="contact-name">
                      {message.name}
                    </td>

                    <td>
                      <a href={`mailto:${message.email}`}>
                        {message.email}
                      </a>
                    </td>

                    <td>
                      {message.phone || "N/A"}
                    </td>

                    <td>
                      <span className="contact-service-badge">
                        {message.service || "General"}
                      </span>
                    </td>

                    <td className="contact-message-text">
                      {message.message}
                    </td>

                    <td>
                      {message.created_at
                        ? new Date(
                            message.created_at
                          ).toLocaleDateString("en-IN")
                        : "N/A"}
                    </td>

                    <td>
                      <button
                        className="contact-delete-btn"
                        onClick={() =>
                          handleDelete(message.id)
                        }
                      >
                        Delete
                      </button>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan="8"
                    className="contact-empty"
                  >
                    No contact messages found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default ContactMessages;
