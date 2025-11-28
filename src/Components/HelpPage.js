import React, { useState } from "react";
import "./HelpPage.css";

export default function HelpPage() {
  const [activeIndex, setActiveIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    salon: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("");

  const faqs = [
    {
      question: "How can I cancel or reschedule my booking?",
      answer:
        "You can cancel or reschedule your salon booking anytime from the “My Bookings” section. Select your appointment and choose an available option. The salon will instantly receive your update.",
    },
    {
      question: "How do I make a payment?",
      answer: "You can pay using UPI, Wallets, Credit/Debit Cards or Pay-at-Salon.",
    },
    {
      question: "What if my appointment is delayed?",
      answer:
        "You will receive an SMS or push notification immediately from the salon or support team.",
    },
    {
      question: "Is my personal data secure?",
      answer:
        "Yes! All user data is encrypted and protected with industry-grade security.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // ⭐ VALIDATION FUNCTION (UPDATED)
  const validateForm = () => {
    let validationErrors = {};

    if (!formData.name.trim()) validationErrors.name = "Name is required.";
    if (!formData.email.trim()) validationErrors.email = "Email is required.";
    if (!formData.salon.trim())
      validationErrors.salon = "Salon name is required.";
    if (!formData.subject.trim())
      validationErrors.subject = "Please select a subject.";
    if (!formData.message.trim())
      validationErrors.message = "Message cannot be empty.";

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if ((name === "name" || name === "salon") && /[^a-zA-Z\s]/.test(value))
      return;

    setFormData((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error on typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitStatus("success");

    setFormData({
      name: "",
      email: "",
      salon: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setSubmitStatus(""), 4000);
  };

  return (
    <div className="help-wrapper">
      {/* HERO */}
      <div className="help-hero">
        <div className="help-hero-overlay">
          <h1>Help & Support</h1>
          <p>Your comfort is our priority. We’re here to assist you anytime.</p>
        </div>
      </div>

      {/* ===================== QUERY FORM ===================== */}
      <div className="help-form-container container">
        <h3 className="help-form-title">Send Your Query</h3>
        <p className="help-form-subtitle">
          Fill up the form and our support team will respond within 24 hours.
        </p>

        {submitStatus === "success" && (
          <div className="help-success-box">
            Your query has been submitted!
          </div>
        )}

        <form onSubmit={handleSubmit} className="help-form">
          <div className="help-row">
            {/* NAME */}
            <div className="help-field">
              <label>Your Name *</label>
              <input
                type="text"
                name="name"
                className={`help-input ${errors.name ? "help-error-border" : ""}`}
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleInputChange}
              />
              {errors.name && <p className="help-error-text">{errors.name}</p>}
            </div>

            {/* EMAIL */}
            <div className="help-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                className={`help-input ${errors.email ? "help-error-border" : ""}`}
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
              />
              {errors.email && (
                <p className="help-error-text">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="help-row">
            {/* SALON NAME (REQUIRED) */}
            <div className="help-field">
              <label>Salon Name *</label>
              <input
                type="text"
                name="salon"
                className={`help-input ${errors.salon ? "help-error-border" : ""}`}
                placeholder="Enter salon name"
                value={formData.salon}
                onChange={handleInputChange}
              />
              {errors.salon && (
                <p className="help-error-text">{errors.salon}</p>
              )}
            </div>

            {/* SUBJECT */}
            <div className="help-field">
              <label>Subject *</label>
              <select
                name="subject"
                className={`help-input ${errors.subject ? "help-error-border" : ""}`}
                value={formData.subject}
                onChange={handleInputChange}
              >
                <option value="">Select subject</option>
                <option value="booking">Booking Issue</option>
                <option value="payment">Payment Issue</option>
                <option value="salon-query">Salon Query</option>
                <option value="refund">Cancellation / Refund</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
              {errors.subject && (
                <p className="help-error-text">{errors.subject}</p>
              )}
            </div>
          </div>

          {/* MESSAGE */}
          <div className="help-field">
            <label>Your Message *</label>
            <textarea
              name="message"
              className={`help-input help-textarea ${
                errors.message ? "help-error-border" : ""
              }`}
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleInputChange}
            ></textarea>
            {errors.message && (
              <p className="help-error-text">{errors.message}</p>
            )}
          </div>

          <div className="help-btn-center">
            <button className="help-btn">Submit Query</button>
          </div>
        </form>
      </div>

      {/* ===================== FAQ ===================== */}
      <div className="faq-section container">
        <h2 className="faq-title">Frequently Asked Questions</h2>

        {faqs.map((faq, index) => (
          <div key={index} className="faq-box">
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <span>{faq.question}</span>
              <span>{activeIndex === index ? "−" : "+"}</span>
            </div>
            {activeIndex === index && (
              <div className="faq-answer">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>

      {/* ===================== SUPPORT SECTION ===================== */}
      <div className="help-support">
        <h2>Need More Help?</h2>
        <p>Contact our support team anytime — 24/7 available.</p>

        <div className="help-support-buttons">
          <a href="mailto:support@salonhub.com" className="help-support-btn">
            📧 Email Support
          </a>
          <a href="tel:+919876543210" className="help-support-btn">
            📞 Call Us
          </a>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="help-support-btn"
          >
            💬 WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
