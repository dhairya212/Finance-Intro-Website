import React from "react";

// STEP 1: Import React Router
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// STEP 2: Import Header and Footer
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Servicedetails from "./Components/Servicedetails";
import ScrollToTop from "./Components/ScrollToTop";




// STEP 4: Import all website pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import WhyChooseUs from "./Pages/Whychooseus";
import Contact from "./Pages/Contact";
import Blogs from "./Pages/Blogs";
import Faqs from "./Pages/Faqs";
import EMICalculatorPage from "./Pages/EMICalculatorPage";
import Cta from "./Pages/Cta";

// STEP 5: Import App CSS
import "./App.css";

// STEP 6: Create App component
function App() {
  return (

    // STEP 7: Start BrowserRouter
    <BrowserRouter>

{/* Automatically scroll to top when changing pages */}
      <ScrollToTop />
      {/* STEP 9: Main website container */}
      <div className="app-container">

        {/* STEP 10: Website Header */}
        <Header />

        {/* STEP 11: Main page content */}
        <main className="main-content">

          {/* STEP 12: Website routes */}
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
            <Route path="/emi-calculator" element={<EMICalculatorPage />} />
         
         <Route path="/whychooseus" element={<WhyChooseUs />} />
            <Route path="/contact" element={<Contact />} />

            {/* Blogs Page */}
            <Route path="/blogs" element={<Blogs />} />

            {/* FAQs Page */}
            <Route path="/faqs" element={<Faqs />} />

            {/* CTA Page */}
            <Route path="/cta" element={<Cta />} />

          </Routes>

        </main>

        {/* STEP 13: Website Footer */}
        <Footer />

      </div>

    </BrowserRouter>
  );
}

// STEP 14: Export App
export default App;