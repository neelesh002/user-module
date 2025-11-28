import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">

       
      {/* HERO SECTION */}
      <section className="about-hero">
        <div>
          <h1>
            About <span>Sizzers</span>
          </h1>
          <p>Your beauty, our passion — we make you shine!</p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="about-content container">
        <div className="about-text">
          <h2>Welcome to Sizzers</h2>
          <p>
            Sizzers is your one-stop destination for booking top-rated salon
            and spa services. Our mission is to connect customers with the best
            professionals near them — ensuring comfort, quality, and convenience
            at your fingertips.
          </p>
          <p>
            We believe beauty and grooming should be accessible to everyone.
            That’s why we bring together skilled salon experts, trusted brands,
            and modern technology to give you a seamless booking experience.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://i.pinimg.com/736x/95/ba/0f/95ba0f3e338a1ad09ea8116c12cb5ad2.jpg"
            alt="Salon"
          />
        </div>
      </section>

        <section className="team-section">
        <h2> Top-Rated Salons for Your Perfect Look</h2>
        <p className="team-subtitle">
          Skilled. Passionate. Dedicated to bringing out your best look.
        </p>

        <div className="team-grid container">
          <div className="team-card">
            <img
              src="https://i.pinimg.com/736x/a7/55/50/a75550f7b98671d2efb597156568c169.jpg"
              alt="Stylist"
            />
            <h4> Shine Hub</h4>
            <p>Relaxing body spa, nail art and beauty treatments for all.</p>
          </div>
          <div className="team-card">
            <img
              src="	https://i.pinimg.com/1200x/f9/63/b3/f963b35a28b1483dd6a8a46c69791383.jpg"
              alt="Beautician"
            />
            <h4>Glamour Lounge</h4>
            <p>Expert in luxury hair styling, spa and bridal makeovers.</p>
          </div>
          <div className="team-card">
            <img
              src="https://i.pinimg.com/736x/ef/dc/73/efdc7333d47f23ee60056833e5fb6549.jpg"
              alt="Barber"
            />
            <h4>Urban Glow Salon</h4>
            <p>Professional skincare, facials and hair color services.</p>
          </div>
          <div className="team-card">
            <img
              src="https://i.pinimg.com/736x/26/39/e2/2639e2a0cf28e841841979468f05870a.jpg
"
              alt="Makeup Artist"
            />
            <h4>Elite Touch Studio</h4>
            <p>Trendy men’s grooming, beard care and hair spa packages.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="how-it-works">
        <h2>
          How It <span>Works</span>
        </h2>
        <p className="subtitle">
          Book your beauty appointment in three simple steps
        </p>

        <div className="steps-line container">
          <div className="step">
            <div className="icon-circle">
              <i className="fas fa-search"></i>
            </div>
            <div className="step-number">1</div>
            <h4>Find Your Salon</h4>
            <p>Browse nearby salons, read reviews, and compare services</p>
          </div>

          <div className="step">
            <div className="icon-circle">
              <i className="fas fa-calendar-alt"></i>
            </div>
            <div className="step-number">2</div>
            <h4>Book Appointment</h4>
            <p>Choose your preferred time slot and service instantly</p>
          </div>

          <div className="step">
            <div className="icon-circle">
              <i className="fas fa-check-circle"></i>
            </div>
            <div className="step-number">3</div>
            <h4>Enjoy & Relax</h4>
            <p>Show up and let professionals take care of you</p>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
   

      {/* CONTACT SECTION */}
      <section className="about-footer">
        <h3>Have Questions?</h3>
        <p>
          Reach out to us at <b>support@Sizzer.com</b> or call{" "}
          <b>+91 98765 43210</b>
        </p>
      </section>
    </div>
  );
}
