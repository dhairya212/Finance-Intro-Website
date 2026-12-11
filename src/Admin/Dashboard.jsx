
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

import Sidebar from "./Sidebar";
import "../Admin_css/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      navigate("/admin/login", { replace: true });
    }
  };

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <Sidebar onLogout={handleLogout} />

      {/* Main Dashboard Area */}
      <div className="admin-dashboard-main">

        {/* Dashboard Header */}
        <header className="admin-dashboard-header">

          <div className="admin-dashboard-header-text">
            <h1>Admin Dashboard</h1>
            <p>
              Welcome to Dharma Fin Solution Admin Panel
            </p>
          </div>

          {/* Admin Profile */}
          <div className="admin-profile">
            <div className="admin-profile-icon">
              👤
            </div>

            <div className="admin-profile-info">
              <h4>Administrator</h4>
              <p>Admin</p>
            </div>
          </div>

        </header>

        {/* Dashboard Content */}
        <section className="admin-dashboard-content">
          <Outlet />
        </section>

      </div>
    </div>
  );
}

export default Dashboard;
