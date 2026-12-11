
import React from "react";

// =====================================
// STEP 1: IMPORT REACT ROUTER
// =====================================

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

// =====================================
// STEP 2: IMPORT WEBSITE COMPONENTS
// =====================================

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Servicedetails from "./Components/Servicedetails";
import ScrollToTop from "./Components/ScrollToTop";
import FloatingContact from "./Components/FloatingContact";

// =====================================
// STEP 3: IMPORT WEBSITE PAGES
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
// STEP 4: IMPORT ADMIN COMPONENTS
// =====================================

import AdminLogin from "./Admin/AdminLogin";
import Dashboard from "./Admin/Dashboard";
import DashboardHome from "./Admin/DashboardHome";
import ManageServices from "./Admin/ManageServices";
import ManageBlogs from "./Admin/ManageBlogs";
import ContactMessages from "./Admin/ContactMessages";

// =====================================
// STEP 5: IMPORT APP CSS
// =====================================

import "./App.css";

// =====================================
// STEP 6: APP CONTENT
// =====================================

function AppContent() {
  const location = useLocation();

  // Check Admin Page
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {/* Scroll To Top */}
      <ScrollToTop />

      {/* Website Header */}
      {!isAdmin && <Header />}

      {/* Main Content */}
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

          {/* Home Page */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* About Page */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* Services Page */}
          <Route
            path="/services"
            element={<Services />}
          />

          {/* Service Details */}
          <Route
            path="/services/:serviceId"
            element={<Servicedetails />}
          />

          {/* EMI Calculator */}
          <Route
            path="/emi-calculator"
            element={<EMICalculatorPage />}
          />

          {/* Why Choose Us */}
          <Route
            path="/whychooseus"
            element={<WhyChooseUs />}
          />

          {/* Contact Page */}
          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* Blogs Page */}
          <Route
            path="/blogs"
            element={<Blogs />}
          />

          {/* Blog Details */}
          <Route
            path="/blogs/:id"
            element={<BlogDetails />}
          />

          {/* FAQs Page */}
          <Route
            path="/faqs"
            element={<Faqs />}
          />

          {/* =====================================
              ADMIN ROUTES
          ===================================== */}

          {/* Redirect Admin */}
          <Route
            path="/admin"
            element={
              <Navigate
                to="/admin/login"
                replace
              />
            }
          />

          {/* Admin Login */}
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
              </div>
            }
          />

        </Routes>
      </main>

      {/* Website Footer */}
      {!isAdmin && <Footer />}

      {/* Floating Contact Buttons */}
      {!isAdmin && <FloatingContact />}
    </>
  );
}

// =====================================
// STEP 7: MAIN APP COMPONENT
// =====================================

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <AppContent />
      </div>
    </BrowserRouter>
  );
}

// =====================================
// STEP 8: EXPORT APP
// =====================================

export default App;
