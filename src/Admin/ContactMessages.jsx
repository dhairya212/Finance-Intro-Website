
import React, { useEffect, useState } from "react";
import "../Admin_css/ContactMessages.css";

function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // PHP API URL
  const API_URL =
    "http://localhost/finance_intro_database-main/finance_intro_database/getcontact.php";

  // Fetch contact messages from database
  const fetchMessages = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMessages(data.messages || []);
      } else {
        setError(data.message || "Unable to load messages.");
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Unable to connect to server. Please check XAMPP.");
    } finally {
      setLoading(false);
    }
  };

  // Load messages when component opens
  useEffect(() => {
    fetchMessages();
  }, []);

  // Search contact messages
  const filteredMessages = messages.filter((message) => {
    const searchText = search.toLowerCase().trim();

    return (
      String(message.name || "").toLowerCase().includes(searchText) ||
      String(message.email || "").toLowerCase().includes(searchText) ||
      String(message.phone || "").toLowerCase().includes(searchText) ||
      String(message.service || "").toLowerCase().includes(searchText) ||
      String(message.message || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="contact-messages-page">

      {/* PAGE HEADER */}
      <div className="contact-messages-header">
        <div>
          <h2>Contact Messages</h2>
          <p>Manage messages received from website visitors.</p>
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
        <div className="contact-summary-icon">📩</div>

        <div>
          <h3>{messages.length}</h3>
          <p>Total Messages</p>
        </div>
      </div>

      {/* SEARCH BOX */}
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

            {/* TABLE HEADER */}
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Service</th>
                <th>Message</th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody>
              {filteredMessages.length > 0 ? (
                filteredMessages.map((message, index) => (
                  <tr key={message.id || index}>

                    <td>{message.id || index + 1}</td>

                    <td className="contact-name">
                      {message.name || "N/A"}
                    </td>

                    <td>
                      <a href={`mailto:${message.email}`}>
                        {message.email || "N/A"}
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
                      {message.message || "N/A"}
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="contact-empty">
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
