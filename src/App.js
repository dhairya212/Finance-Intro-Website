
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

// =====================================
// IMPORT WEBSITE COMPONENTS
// =====================================

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Servicedetails from "./Components/Servicedetails";
import ScrollToTop from "./Components/ScrollToTop";

// =====================================
// IMPORT WEBSITE PAGES
// =====================================

import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import WhyChooseUs from "./Pages/Whychooseus";
import Contact from "./Pages/Contact";
import Blogs from "./Pages/Blogs";
import BlogDetails from "./Pages/BlogDetails";
import Faqs from "./Pages/Faqs";
import EMICalculatorPage from "./Pages/EMICalculatorPage";

// =====================================
// IMPORT ADMIN COMPONENTS
// =====================================

import AdminLogin from "./Admin/AdminLogin";
import Dashboard from "./Admin/Dashboard";
import DashboardHome from "./Admin/DashboardHome";
import ManageServices from "./Admin/ManageServices";
import ManageBlogs from "./Admin/ManageBlogs";
import ContactMessages from "./Admin/ContactMessages";

// =====================================
// IMPORT CSS
// =====================================

import "./App.css";

// =====================================
// APP CONTENT
// =====================================

function AppContent() {
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />

      {/* WEBSITE HEADER */}
      {!isAdmin && <Header />}

      {/* MAIN CONTENT */}
      <main
        className={
          isAdmin
            ? "admin-main-content"
            : "main-content"
        }
      >
        <Routes>

          {/* =====================================
              WEBSITE ROUTES
          ===================================== */}

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route
            path="/services/:serviceId"
            element={<Servicedetails />}
          />

          <Route
            path="/emi-calculator"
            element={<EMICalculatorPage />}
          />

          <Route
            path="/whychooseus"
            element={<WhyChooseUs />}
          />

          <Route path="/contact" element={<Contact />} />

          <Route path="/blogs" element={<Blogs />} />

          <Route
            path="/blogs/:id"
            element={<BlogDetails />}
          />

          <Route path="/faqs" element={<Faqs />} />

          {/* =====================================
              ADMIN LOGIN ROUTES
          ===================================== */}

          <Route
            path="/admin"
            element={
              <Navigate
                to="/admin/login"
                replace
              />
            }
          />

          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          {/* =====================================
              ADMIN DASHBOARD ROUTES
          ===================================== */}

          <Route
            path="/admin/dashboard"
            element={<Dashboard />}
          >
            {/* Dashboard Home */}
            <Route
              index
              element={<DashboardHome />}
            />

            {/* Manage Services */}
            <Route
              path="services"
              element={<ManageServices />}
            />

            {/* Manage Blogs */}
            <Route
              path="blogs"
              element={<ManageBlogs />}
            />

            {/* Contact Messages */}
            <Route
              path="contacts"
              element={<ContactMessages />}
            />
          </Route>

          {/* =====================================
              404 PAGE
          ===================================== */}

          <Route
            path="*"
            element={
              <div className="not-found-page">
                <h2>404 - Page Not Found</h2>

                <p>
                  The requested page does not exist.
                </p>

                <button
                  onClick={() => {
                    window.location.href = "/";
                  }}
                >
                  Go to Home
                </button>
              </div>
            }
          />

        </Routes>
      </main>

      {/* WEBSITE FOOTER */}
      {!isAdmin && <Footer />}

      {/* FLOATING CONTACT */}
      {!isAdmin && <FloatingContact />}
    </>
  );
}

// =====================================
// MAIN APP
// =====================================

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
<<<<<<< HEAD

        {/* Website Header */}
        <Header />

        {/* Main Page Content */}
        <main className="main-content">

          {/* Website Routes */}
          <Routes>

            {/* Home Page */}
            <Route path="/" element={<Home />} />

            {/* About Page */}
            <Route path="/about" element={<About />} />

            {/* Services Page */}
            <Route path="/services" element={<Services />} />

            {/* Service Details Page */}
            <Route
              path="/services/:serviceId"
              element={<Servicedetails />}
            />

            {/* EMI Calculator Page */}
            <Route
              path="/emi-calculator"
              element={<EMICalculatorPage />}
            />

            {/* Why Choose Us Page */}
            <Route
              path="/whychooseus"
              element={<WhyChooseUs />}
            />

            {/* Contact Page */}
            <Route path="/contact" element={<Contact />} />

            {/* Blogs Page */}
            <Route path="/blogs" element={<Blogs />} />

            {/* Individual Blog Details Page */}
            <Route
              path="/Blogs/:id"
              element={<BlogDetails />}
            />

            {/* FAQs Page */}
            <Route path="/faqs" element={<Faqs />} />

            
          </Routes>

        </main>

        {/* Website Footer */}
        <Footer />
           {/* Floating Contact Buttons */}
      
=======
        <AppContent />
>>>>>>> dcfa8eef4f46e00f3cecd3da9429d510054103f1
      </div>
    </BrowserRouter>
  );
}

export default App;
