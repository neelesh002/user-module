// src/Components/Hero.js
import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Hero.css";

const heroImages = [
  "/images/A18.webp",
  "/images/A19.webp",
  "/images/A20.webp",
  "/images/A21.jpg",
];

export default function Hero() {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/salons");
  };

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 1200,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    arrows: false,
    pauseOnHover: false,
  };

  return (
    <>
      {/* HERO SECTION (unchanged) */}
      <section className="hero-section">
        <Slider {...settings}>
          {heroImages.map((img, index) => (
            <div key={index} className="hero-slide">
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="hero-image"
              />

              <div className="hero-overlay"></div>

              <div className="hero-text animate-text">
                <h1>
                  Discover Your <span>Perfect Style</span>
                </h1>
                <p>
                  Book top-rated salons near you and redefine your beauty
                  experience with <strong>Sizzer</strong>.
                </p>
                <button className="hero-btn" onClick={handleExploreClick}>
                  Explore Salons
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* NEW SECTION 1: TOP SALONS */}
      {/* <section className="team-section">
        <h2>Top-Rated Salons for Your Perfect Look</h2>
        <p className="team-subtitle">
          Skilled. Passionate. Dedicated to bringing out your best look.
        </p>

        <div className="team-grid container">
          <div className="team-card">
            <img
              src="https://i.pinimg.com/736x/a7/55/50/a75550f7b98671d2efb597156568c169.jpg"
              alt="Stylist"
            />
            <h4>Shine Hub</h4>
            <p>Relaxing body spa, nail art and beauty treatments for all.</p>
          </div>

          <div className="team-card">
            <img
              src="https://i.pinimg.com/1200x/f9/63/b3/f963b35a28b1483dd6a8a46c69791383.jpg"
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
              src="https://i.pinimg.com/736x/26/39/e2/2639e2a0cf28e841841979468f05870a.jpg"
              alt="Makeup Artist"
            />
            <h4>Elite Touch Studio</h4>
            <p>Trendy men’s grooming, beard care and hair spa packages.</p>
          </div>
        </div>
      </section> */}

      {/* NEW SECTION 2: HOW IT WORKS */}
      {/* <section className="how-it-works">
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
            <h4>Enjoy and Relax</h4>
            <p>Show up and let professionals take care of you</p>
          </div>
        </div>
      </section> */}
    </>
  );
}
