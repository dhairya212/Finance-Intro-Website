
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =====================================
  // HANDLE ADMIN LOGIN
  // =====================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    const trimmedUsername = username.trim();

    if (!trimmedUsername || !password) {
      setError("Please enter username and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost/finance_intro_database-main/finance_intro_database/admin_login.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: trimmedUsername,
            password: password,
          }),
        }
      );

      const data = await response.json();

      // Check login response
      if (response.ok && data.success) {
        setUsername("");
        setPassword("");

        // Redirect to admin dashboard
        navigate("/admin/dashboard", {
          replace: true,
        });
      } else {
        setError(
          data.message || "Invalid username or password."
        );
      }
    } catch (err) {
      console.error("Admin Login Error:", err);

      setError(
        "Unable to connect to server. Please check Apache and MySQL in XAMPP."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // LOGIN PAGE UI
  // =====================================

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">

        {/* LOGO */}
        <div className="admin-login-logo">
          <div className="admin-login-icon">
            💼
          </div>

          <h1>Dharma Fin Solution</h1>

          <p>Admin Panel</p>
        </div>

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin}>
          <h2>Admin Login</h2>

          <p className="admin-login-subtitle">
            Login to manage your website
          </p>

          {/* USERNAME */}
          <div className="admin-login-field">
            <label htmlFor="admin-username">
              Username
            </label>

            <input
              id="admin-username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              required
              autoComplete="username"
              disabled={loading}
            />
          </div>

          {/* PASSWORD */}
          <div className="admin-login-field">
            <label htmlFor="admin-password">
              Password
            </label>

            <input
              id="admin-password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              autoComplete="current-password"
              disabled={loading}
            />
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p
              className="admin-login-error"
              role="alert"
            >
              {error}
            </p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="admin-login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* FOOTER */}
        <div className="admin-login-footer">
          Dharma Fin Solution © 2026
        </div>

      </div>
    </div>
  );
}

export default AdminLogin;
