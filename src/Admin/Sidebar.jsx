import React from "react";
import { NavLink } from "react-router-dom";
import "../Admin_css/Sidebar.css";

function Sidebar({ onLogout }) {
  return (
    <aside className="admin-sidebar-new">
      <div className="admin-sidebar-new-logo">
        <h2>Dharma Fin Solution</h2>
        <span>Admin Panel</span>
      </div>

      <nav className="admin-sidebar-new-nav">
        <NavLink
          to="/admin/dashboard"
          end
          className={({ isActive }) =>
            isActive ? "admin-sidebar-new-link active" : "admin-sidebar-new-link"
          }
        >
          <span>▦</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/dashboard/services"
          className={({ isActive }) =>
            isActive ? "admin-sidebar-new-link active" : "admin-sidebar-new-link"
          }
        >
          <span>◈</span>
          Manage Services
        </NavLink>

        <NavLink
          to="/admin/dashboard/blogs"
          className={({ isActive }) =>
            isActive ? "admin-sidebar-new-link active" : "admin-sidebar-new-link"
          }
        >
          <span>▤</span>
          Manage Blogs
        </NavLink>

        <NavLink
          to="/admin/dashboard/contacts"
          className={({ isActive }) =>
            isActive ? "admin-sidebar-new-link active" : "admin-sidebar-new-link"
          }
        >
          <span>✉</span>
          Contact Messages
        </NavLink>
      </nav>

      <div className="admin-sidebar-new-bottom">
        <button
          type="button"
          className="admin-sidebar-new-logout"
          onClick={onLogout}
        >
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;