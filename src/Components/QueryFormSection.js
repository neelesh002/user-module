import React, { useState } from "react";
import "./QueryFormSection.css";

export default function QueryFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    salon: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if ((name === "name" || name === "salon") && /[^a-zA-Z\s]/.test(value)) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.salon.trim()) newErrors.salon = "Salon name is required.";
    if (!formData.subject.trim()) newErrors.subject = "Please select a subject.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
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

    setTimeout(() => setSubmitStatus(""), 5000);
  };

  return (
    <div className="home-contact-section bg-black text-light py-5">

      {/* ⭐ SECTION 1 — TOP RATED SALONS */}
      <section className="team-section">
        <h2>Top-Rated Salons for Your Perfect Look</h2>
        <p className="team-subtitle">
          Skilled. Passionate. Dedicated to bringing out your best look.
        </p>

        <div className="team-grid container">

          <div className="team-card" onClick={() => window.location.href = "/salon/Shine%20Hub"}>
            <div className="rating-badge">⭐ 4.8 (152)</div>
            <img src="https://i.pinimg.com/736x/a7/55/50/a75550f7b98671d2efb597156568c169.jpg" alt="" />
            <h4>Shine Hub</h4>
            <p>Relaxing body spa, nail art and beauty treatments.</p>
          </div>

          <div className="team-card" onClick={() => window.location.href = "/salon/Glamour%20Lounge"}>
            <div className="rating-badge">⭐ 4.6 (98)</div>
            <img src="https://i.pinimg.com/1200x/f9/63/b3/f963b35a28b1483dd6a8a46c69791383.jpg" alt="" />
            <h4>Glamour Lounge</h4>
            <p>Expert in luxury hair styling, spa & bridal makeovers.</p>
          </div>

          <div className="team-card" onClick={() => window.location.href = "/salon/Urban%20Glow"}>
            <div className="rating-badge">⭐ 4.7 (121)</div>
            <img src="https://i.pinimg.com/736x/ef/dc/73/efdc7333d47f23ee60056833e5fb6549.jpg" alt="" />
            <h4>Urban Glow Salon</h4>
            <p>Professional skincare, facials & hair color services.</p>
          </div>

          <div className="team-card" onClick={() => window.location.href = "/salon/Elite%20Touch"}>
            <div className="rating-badge">⭐ 4.9 (204)</div>
            <img src="https://i.pinimg.com/736x/26/39/e2/2639e2a0cf28e841841979468f05870a.jpg" alt="" />
            <h4>Elite Touch Studio</h4>
            <p>Trendy men’s grooming, beard care & hair spa packages.</p>
          </div>

        </div>
      </section>

      {/* ⭐ SECTION 2 — HOW IT WORKS */}
      <section className="how-it-works">
        <h2>How It <span>Works</span></h2>
        <p className="subtitle">Book your beauty appointment in three simple steps</p>

        <div className="steps-line container">

          <div className="step">
            <div className="icon-circle"><i className="fas fa-search"></i></div>
            <div className="step-number">1</div>
            <h4>Find Your Salon</h4>
            <p>Browse and compare services & reviews.</p>
          </div>

          <div className="step">
            <div className="icon-circle"><i className="fas fa-calendar-alt"></i></div>
            <div className="step-number">2</div>
            <h4>Book Appointment</h4>
            <p>Select preferred time slot instantly.</p>
          </div>

          <div className="step">
            <div className="icon-circle"><i className="fas fa-check-circle"></i></div>
            <div className="step-number">3</div>
            <h4>Enjoy and Relax</h4>
            <p>Let professionals take care of the rest.</p>
          </div>

        </div>
      </section>

      {/* ⭐ SECTION 3 — NEW QUERY FORM (REPLACED OLD FORM) */}
      <div className="qfs-wrapper container">

        {/* LEFT FORM BOX */}
        <div className="qfs-left-card">
          <h2 className="qfs-heading">Send Your Query</h2>
          <p className="qfs-subtitle">Have any question? We're here to help you 24/7.</p>

          {submitStatus === "success" && (
            <div className="qfs-success">✔ Your query has been submitted successfully!</div>
          )}

          <form onSubmit={handleSubmit} className="qfs-form">

            <div className="qfs-row">
              <div className="qfs-field">
                <label>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className={`qfs-input ${errors.name ? "qfs-error-border" : ""}`}
                  value={formData.name}
                  onChange={handleInputChange}
                />
                {errors.name && <p className="qfs-error">{errors.name}</p>}
              </div>

              <div className="qfs-field">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className={`qfs-input ${errors.email ? "qfs-error-border" : ""}`}
                  value={formData.email}
                  onChange={handleInputChange}
                />
                {errors.email && <p className="qfs-error">{errors.email}</p>}
              </div>
            </div>

            <div className="qfs-row">
              <div className="qfs-field">
                <label>Salon Name *</label>
                <input
                  type="text"
                  name="salon"
                  placeholder="Enter salon name"
                  className={`qfs-input ${errors.salon ? "qfs-error-border" : ""}`}
                  value={formData.salon}
                  onChange={handleInputChange}
                />
                {errors.salon && <p className="qfs-error">{errors.salon}</p>}
              </div>

              <div className="qfs-field">
                <label>Subject *</label>
                <select
                  name="subject"
                  className={`qfs-input ${errors.subject ? "qfs-error-border" : ""}`}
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
                {errors.subject && <p className="qfs-error">{errors.subject}</p>}
              </div>
            </div>

            <div className="qfs-field">
              <label>Your Message *</label>
              <textarea
                name="message"
                placeholder="Describe your query..."
                className={`qfs-input qfs-textarea ${errors.message ? "qfs-error-border" : ""}`}
                value={formData.message}
                onChange={handleInputChange}
              ></textarea>
              {errors.message && <p className="qfs-error">{errors.message}</p>}
            </div>

            <button className="qfs-btn">Submit Query</button>

          </form>
        </div>

        {/* RIGHT SUPPORT BOX */}
        <div className="qfs-right-support">
          <h2 className="qfs-support-title">Need More Help?</h2>
          <p className="qfs-support-text">
            Our expert team is available <strong>24/7</strong> to assist you.
          </p>

          <div className="qfs-support-buttons">
            <a href="mailto:support@salonhub.com" className="qfs-support-btn">📧 Email Support</a>
            <a href="tel:+919876543210" className="qfs-support-btn">📞 Call Support</a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="qfs-support-btn">💬 WhatsApp Support</a>
          </div>
        </div>

      </div>

    </div>
  );
}
