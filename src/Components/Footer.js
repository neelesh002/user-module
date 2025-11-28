import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function SalonFooter({
  tagline = "Your beauty, our care.",
  links = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Help & Support", href: "/help" },
    { label: "Contact", href: "/contact" },
  ],
  services = [
    { name: "Haircut", path: "#" },
    { name: "Facial", path: "#" },
    { name: "Massage", path: "#" },
    { name: "Makeup", path: "#" },
  ],
  address = "Near Main Market, Pune",
  phone = "+91 98765 43210",
  email = "hello@Sizzer.com",
}) {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-grid">
          {/* About Section */}
          <div className="footer-section">
            <h2 className="footer-brand">
              <img
                src="/images/SIZZER3.png"
                alt="Salon Logo"
                className="footer-logo"
              />
            </h2>
            <p className="footer-tagline">{tagline}</p>
            <div className="footer-socials">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="social-icon">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-list">
              {links.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Services */}
          <div className="footer-section">
            <h3 className="footer-heading">Popular Services</h3>
            <ul className="footer-list">
              {services.map((service, idx) => (
                <li key={idx}>
                  <Link to={service.path} className="footer-link">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-section">
            <h3 className="footer-heading">Contact Us</h3>
            <p className="footer-address">{address}</p>
            <a href={`tel:${phone}`} className="footer-contact">
              <Phone size={16} /> {phone}
            </a>
            <a href={`mailto:${email}`} className="footer-contact">
              <Mail size={16} /> {email}
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-text">
            <a className="footer-text" href="https://kavyainfoweb.com/">
              Design & Developed by Kavya Infoweb Pvt. Ltd
            </a>
          </div>
          <p>
            © {new Date().getFullYear()} <span>Sizzer</span> — All rights
            reserved.
          </p>

          {/* ✅ Privacy & Terms Link */}
          <div className="footer-bottom-links">
            <Link to="/terms" className="footer-link">
              Privacy & Terms
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bar"></div>
    </footer>
  );
}