
import React from "react";
import "../Admin_css/DashboardHome.css";

function DashboardHome() {
  const dashboardCards = [
    {
      title: "Total Services",
      count: "4",
      icon: "💼",
      color: "blue",
    },
    {
      title: "Total Blogs",
      count: "0",
      icon: "📝",
      color: "purple",
    },
    {
      title: "Contact Messages",
      count: "0",
      icon: "📩",
      color: "green",
    },
  ];

  const quickActions = [
    {
      title: "Manage Financial Services",
      description: "View and update your financial services.",
      icon: "💼",
    },
    {
      title: "Update Website Blogs",
      description: "Create and manage website blogs.",
      icon: "📝",
    },
    {
      title: "View Contact Messages",
      description: "Check messages received from customers.",
      icon: "📩",
    },
  ];

  return (
    <div className="dashboard-home">

      {/* WELCOME SECTION */}
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-label">
            ADMIN OVERVIEW
          </span>

          <h1>Welcome Back!</h1>

          <p>
            Manage your Dharma Fin Solution website
            from one place.
          </p>
        </div>

        <div className="dashboard-welcome-icon">
          🏠
        </div>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="dashboard-cards">

        {dashboardCards.map((card, index) => (
          <div
            className="dashboard-card"
            key={index}
          >
            <div className={`dashboard-card-icon ${card.color}`}>
              {card.icon}
            </div>

            <div className="dashboard-card-info">
              <p>{card.title}</p>
              <h2>{card.count}</h2>
            </div>

            <div className="dashboard-card-arrow">
              →
            </div>
          </div>
        ))}

      </div>

      {/* WEBSITE OVERVIEW */}
      <div className="dashboard-info">

        <div className="dashboard-info-box overview-box">
          <div className="dashboard-section-title">
            <div className="dashboard-section-icon">
              📊
            </div>

            <div>
              <h2>Website Overview</h2>
              <p>Financial Growth & Management</p>
            </div>
          </div>

          <div className="dashboard-overview-content">
            <h3>Dharma Fin Solution</h3>

            <p>
              Welcome to the Dharma Fin Solution Admin Panel.
              You can manage your services, blogs, and customer
              contact messages here.
            </p>

            <div className="dashboard-status">
              <span className="status-dot"></span>
              Website Management Active
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="dashboard-info-box actions-box">

          <div className="dashboard-section-title">
            <div className="dashboard-section-icon">
              ⚡
            </div>

            <div>
              <h2>Quick Actions</h2>
              <p>Manage your website easily</p>
            </div>
          </div>

          <div className="dashboard-quick-actions">

            {quickActions.map((action, index) => (
              <div
                className="dashboard-action-item"
                key={index}
              >
                <div className="dashboard-action-icon">
                  {action.icon}
                </div>

                <div className="dashboard-action-text">
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>

                <span className="dashboard-action-arrow">
                  →
                </span>
              </div>
            ))}

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="dashboard-footer">
        <p>
          🔒 Secure Admin Access | Dharma Fin Solution © 2026
        </p>
      </div>

    </div>
  );
}

export default DashboardHome;
