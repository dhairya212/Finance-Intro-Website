import React, { useEffect, useState } from "react";
import "../Admin_css/ContactMessages.css";

const API_URL = "http://localhost/finance_backend/getcontact.php";

function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchMessages() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
      });

      const raw = await response.text();
      let data;

      try {
        data = JSON.parse(raw);
      } catch {
        console.error("getcontact.php returned non-JSON:", raw);
        throw new Error(
          "The PHP API returned HTML instead of JSON. Check the XAMPP/PHP error log."
        );
      }

      if (!response.ok) {
        throw new Error(data.message || `Server error (${response.status}).`);
      }

      if (!data.success) {
        throw new Error(data.message || "Unable to load messages.");
      }

      setMessages(Array.isArray(data.messages) ? data.messages : []);
    } catch (err) {
      console.error("Fetch Error:", err);
      setError(
        err.message || "Unable to connect to the server. Check XAMPP."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  const searchText = search.toLowerCase().trim();

  const filteredMessages = messages.filter((message) =>
    [
      message.name,
      message.email,
      message.phone,
      message.service,
      message.message,
    ].some((value) => String(value || "").toLowerCase().includes(searchText))
  );

  return (
    <div className="contact-messages-page">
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

      <div className="contact-summary-card">
        <div className="contact-summary-icon">📩</div>
        <div>
          <h3>{messages.length}</h3>
          <p>Total Messages</p>
        </div>
      </div>

      <div className="contact-search-box">
        <input
          type="text"
          placeholder="Search by name, email, phone, service..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {error && <div className="contact-error">{error}</div>}

      {loading ? (
        <div className="contact-loading">Loading contact messages...</div>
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
              </tr>
            </thead>

            <tbody>
              {filteredMessages.length > 0 ? (
                filteredMessages.map((message, index) => (
                  <tr key={message.id ?? index}>
                    <td>{message.id ?? index + 1}</td>
                    <td className="contact-name">{message.name || "N/A"}</td>
                    <td>
                      {message.email ? (
                        <a href={`mailto:${message.email}`}>{message.email}</a>
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td>{message.phone || "N/A"}</td>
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