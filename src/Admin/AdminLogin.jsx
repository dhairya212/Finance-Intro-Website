import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle Admin Login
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

      if (response.ok && data.success) {
        setUsername("");
        setPassword("");

        navigate("/admin/dashboard", {
          replace: true,
        });
      } else {
        setError(data.message || "Invalid username or password.");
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

  return (
    <div className="admin-login-container">
      <div className="admin-login-wrapper">

        {/* LEFT DESIGN SECTION */}
        <div className="admin-login-left">
          <div className="admin-login-brand">
            <div className="admin-login-brand-icon">
              <svg
                width="35"
                height="35"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-8h6v8" />
                <path d="M9 8h.01M15 8h.01" />
              </svg>
            </div>

            <h1>Dharma Fin Solution</h1>
            <p>Financial Growth & Management</p>
          </div>

          <div className="admin-login-illustration">
            <div className="admin-login-circle circle-one"></div>
            <div className="admin-login-circle circle-two"></div>

            <div className="admin-login-chart">
              <div className="chart-heading">
                <span>Financial Overview</span>
                <span className="chart-status">● Active</span>
              </div>

              <div className="chart-value">₹ Financial Growth</div>

              <div className="chart-bars">
                <div className="chart-bar bar-one"></div>
                <div className="chart-bar bar-two"></div>
                <div className="chart-bar bar-three"></div>
                <div className="chart-bar bar-four"></div>
                <div className="chart-bar bar-five"></div>
                <div className="chart-bar bar-six"></div>
              </div>

              <div className="chart-footer">
                <span>Manage</span>
                <span>Secure</span>
                <span>Grow</span>
              </div>
            </div>
          </div>

          <div className="admin-login-left-footer">
            <h2>Manage Your Business Smarter</h2>
            <p>
              Access your administration dashboard to manage website
              content, contact messages, blogs and more.
            </p>
          </div>
        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="admin-login-right">
          <div className="admin-login-form-wrapper">

            <div className="admin-login-top-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>

            <h2>Welcome Back!</h2>

            <p className="admin-login-subtitle">
              Sign in to access your admin dashboard.
            </p>

            <form onSubmit={handleLogin}>
              {/* USERNAME */}
              <div className="admin-login-field">
                <label htmlFor="admin-username">Username</label>

                <div className="admin-login-input-wrapper">
                  <span className="admin-login-input-icon">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                    </svg>
                  </span>

                  <input
                    id="admin-username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoComplete="username"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="admin-login-field">
                <label htmlFor="admin-password">Password</label>

                <div className="admin-login-input-wrapper">
                  <span className="admin-login-input-icon">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="admin-login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    disabled={loading}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="admin-login-error" role="alert">
                  <span>!</span>
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="admin-login-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="admin-login-spinner"></span>
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In to Dashboard
                    <span className="admin-login-arrow">→</span>
                  </>
                )}
              </button>
            </form>

            <div className="admin-login-security">
              <span>🔒</span>
              Secure Admin Access
            </div>

            <div className="admin-login-footer">
              Dharma Fin Solution © 2026
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;