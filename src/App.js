import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import ScrollToTop from "./Components/ScrollToTop";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import SalonShowcase from "./Components/SalonShowcase";
import SalonServices from "./Components/SalonServices";
import Wishlist from "./Components/Wishlist";
import Cart from "./Components/Cart";
import About from "./Components/About";
import TermsAndConditions from "./Components/TermsAndConditions";
import PaymentPage from "./Components/PaymentPage";
import HelpPage from "./Components/HelpPage";
import ContactPage from "./Components/ContactPage";
import ViewBooking from "./Components/ViewBooking";
import Profile from "./Components/Profile";
import Login from "./Components/Login";
import Register from "./Components/Register";
import ForgotPassword from "./Components/ForgotPassword";
import Settings from "./Components/Settings";

import Salons from "./Components/Salons";
import QueryFormSection from "./Components/QueryFormSection";
import CategoryServices from "./Components/CategoryServices";

import "./App.css";

function AppContent() {
  const [wishlist, setWishlist] = useState([]);
  const location = useLocation();

  const addToWishlist = (salon) => {
    setWishlist((prev) => {
      if (prev.some((item) => item.name === salon.name)) return prev;
      return [...prev, salon];
    });
  };

  // ⭐ HIDE HEADER + FOOTER + BREADCRUMB ON AUTH PAGES
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password";

  return (
    <div className="App">

      {/* ⭐ Show header only when NOT on login/register/forgot-password */}
      {!hideLayout && <Header />}
     

      <Routes>
        {/* Salon List Page */}
        <Route path="/salon" element={<Salons addToWishlist={addToWishlist} />} />

        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <SalonShowcase addToWishlist={addToWishlist} />
             
              <QueryFormSection />
            </>
          }
        />

        {/* Salon Pages */}
        <Route path="/salons" element={<Salons addToWishlist={addToWishlist} />} />
        <Route path="/salon/:salonName" element={<SalonServices />} />

        {/* Other Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/wishlist" element={<Wishlist wishlist={wishlist} />} />
        <Route path="/bookings" element={<ViewBooking />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        {/* Auth Pages (No Header/Footer) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/category/:category" element={<CategoryServices />} />
      </Routes>

      {/* ⭐ Show footer only when NOT on login/register/forgot-password */}
      {!hideLayout && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
