import React, { useState, useEffect, useRef } from "react";
import {
  User,
  LogOut,
  Settings,
  ShoppingCart,
  Heart,
  Calendar,
  Menu,
  X,
  Search,
  MapPin
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [locationQuery, setLocationQuery] = useState("");
  const [serviceQuery, setServiceQuery] = useState("");
  const [filteredLocations, setFilteredLocations] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);

  const suggestionsRef = useRef(null);

  const locations = ["Mumbai", "Delhi", "Bangalore", "Pune", "Chennai", "Hyderabad"];
  const services = ["Haircut", "Facial", "Spa", "Makeup", "Nail Art", "Beard Trim", "Hair Coloring"];

  /* CART COUNT */
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    setCartCount(totalItems);
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setDropdownOpen(false);
    navigate("/login");
  };

  /* SEARCH FILTERING */
  useEffect(() => {
    setFilteredLocations(
      locations.filter((loc) =>
        loc.toLowerCase().includes(locationQuery.toLowerCase())
      )
    );
  }, [locationQuery]);

  useEffect(() => {
    setFilteredServices(
      services.filter((srv) =>
        srv.toLowerCase().includes(serviceQuery.toLowerCase())
      )
    );
  }, [serviceQuery]);

  /* HIDE SUGGESTIONS ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClick = (e) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target)) {
        setFilteredLocations([]);
        setFilteredServices([]);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="header-container">

      {/* ROW 1 */}
      <div className="top-nav">

        {/* LOGO */}
        <div className="logo" onClick={() => handleNavigate("/")}>
          <img src="/images/SIZZER3.png" className="logo-img" alt="logo" />
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* RIGHT ICONS */}
        <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <div className="icons-section">

            {/* WISHLIST */}
            <button className="icon-btn" onClick={() => handleNavigate("/wishlist")}>
              <Heart size={22} />
            </button>

            {/* CART */}
            <button className="icon-btn" onClick={() => handleNavigate("/cart")} style={{ position: "relative" }}>
              <ShoppingCart size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            {/* ACCOUNT DROPDOWN */}
            <div className="user-dropdown">
              <button
                className="user-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <User size={22} />
                <span>Account</span>
              </button>

              {/* CLICK-BASED DROPDOWN (fixed) */}
              <div className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
                <button onClick={() => handleNavigate("/profile")}>
                  <User size={16} /> Profile
                </button>
                <button onClick={() => handleNavigate("/bookings")}>
                  <Calendar size={16} /> Bookings
                </button>
                <button onClick={() => handleNavigate("/settings")}>
                  <Settings size={16} /> Settings
                </button>
                <button onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ROW 2 — SEARCH BAR */}
      <div className="search-row" ref={suggestionsRef}>

        {/* LOCATION SEARCH */}
        <div className="search-box">
          <MapPin className="search-icon" />
          <input
            type="text"
            placeholder="Search location..."
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
          />
          {locationQuery && filteredLocations.length > 0 && (
            <ul className="suggestions-list">
              {filteredLocations.map((loc, idx) => (
                <li key={idx} onClick={() => setLocationQuery(loc)}>
                  {loc}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* SERVICE SEARCH */}
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search services or salons..."
            value={serviceQuery}
            onChange={(e) => setServiceQuery(e.target.value)}
          />
          {serviceQuery && filteredServices.length > 0 && (
            <ul className="suggestions-list">
              {filteredServices.map((srv, idx) => (
                <li key={idx} onClick={() => setServiceQuery(srv)}>
                  {srv}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* SEARCH BUTTON */}
        <button className="search-btn">
          <Search size={20} />
        </button>
      </div>

    </header>
  );
}
