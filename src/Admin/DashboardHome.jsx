
import React from "react";
import "../Admin_css/DashboardHome.css";

function DashboardHome() {
  const dashboardCards = [
    {
      title: "Total Services",
      count: "4",
      icon: "💼",
      color: "#e3f2fd",
    },
    {
      title: "Total Blogs",
      count: "0",
      icon: "📝",
      color: "#f3e5f5",
    },
    {
      title: "Contact Messages",
      count: "0",
      icon: "📩",
      color: "#e8f5e9",
    },
    {
      title: "Appointments",
      count: "0",
      icon: "📅",
      color: "#fff3e0",
    },
  ];

  return (
    <div className="dashboard-home">

      {/* PAGE TITLE */}
      <div className="dashboard-welcome">
        <h1>Welcome to Dashboard</h1>
        <p>
          Manage your Dharma Fin Solution website
          from one place.
        </p>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="dashboard-cards">

        {dashboardCards.map((card, index) => (
          <div className="dashboard-card" key={index}>

            <div
              className="dashboard-card-icon"
              style={{ backgroundColor: card.color }}
            >
              {card.icon}
            </div>

            <div className="dashboard-card-info">
              <h3>{card.title}</h3>
              <h2>{card.count}</h2>
            </div>

          </div>
        ))}

      </div>

      {/* QUICK INFORMATION */}
      <div className="dashboard-info">

        <div className="dashboard-info-box">
          <h2>Website Overview</h2>

          <p>
            Welcome to the Dharma Fin Solution Admin Panel.
            You can manage your services, blogs, and
            customer contact messages here.
          </p>
        </div>

        <div className="dashboard-info-box">
          <h2>Quick Actions</h2>

          <ul>
            <li>Manage Financial Services</li>
            <li>Update Website Blogs</li>
            <li>View Contact Messages</li>
            <li>Manage Appointments</li>
          </ul>
        </div>

      </div>

    </div>
  );
}

export default DashboardHome;
