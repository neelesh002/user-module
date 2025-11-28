import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./ContactPage.css";

export default function ContactPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // ✅ Proper change handler using 'name' attribute
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // ✅ Redirect to home after 2 seconds
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div className="contact-page">
      {/* ✅ Hero Section */}
      <div className="contact-hero">
        <div className="overlay text-center">
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-subtitle">
            We're here to help you with any queries, feedback, or assistance.
          </p>
        </div>
      </div>

      {/* ✅ Contact Info Cards */}
      <div className="container contact-info my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="info-card text-center p-4">
              <FaPhoneAlt className="info-icon" />
              <h5 className="text-golden mt-3">Phone</h5>
              <p className="text-light">+91 98765 43210</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="info-card text-center p-4">
              <FaEnvelope className="info-icon" />
              <h5 className="text-golden mt-3">Email</h5>
              <p className="text-light">support@Sizzer.com</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="info-card text-center p-4">
              <FaMapMarkerAlt className="info-icon" />
              <h5 className="text-golden mt-3">Location</h5>
              <p className="text-light">Dharampeth, Nagpur, Maharashtra</p>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Contact Form */}
      <div className="container contact-form-section py-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="text-golden mb-3">Send us a Message</h2>
            <p className="text-light mb-4">
              Have a question or feedback? Fill out the form below and our team
              will get back to you shortly.
            </p>

            {!submitted ? (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    name="subject"
                    className="form-control"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    name="message"
                    className="form-control"
                    rows="4"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-golden">
                  Send Message
                </button>
              </form>
            ) : (
              <div className="text-center mt-4">
                <h4 className="text-golden">✅ Thank you!</h4>
                <p className="text-light">
                  Your message has been sent successfully.
                </p>
              
              </div>
            )}
          </div>

          {/* ✅ Map Section */}
          <div className="col-md-6">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.837118428635!2d79.0679!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0e57e94b46b%3A0x3087c6b94a88b19!2sDharampeth%2C%20Nagpur!5e0!3m2!1sen!2sin!4v1699308400012!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: "10px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
