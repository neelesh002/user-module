import React from "react";
import { useNavigate } from "react-router-dom";
import "./SalonShowcase.css";

const salons = [
  {
    name: "Luxury Cuts",
    quote: "Style that defines confidence.",
    image: "/images/A1.jpg",
    openingTime: "9:00 AM",
    closingTime: "9:00 PM",
    contact: "+91 98765 43210",
    address: "Shop No. 2, Hilltop Road, Dharampeth, Nagpur",
    rating: 4.8,
    reviews: 152,
  },
  {
    name: "Urban Glow",
    quote: "Beauty beyond imagination.",
    image: "/images/A2.avif",
    openingTime: "10:00 AM",
    closingTime: "8:00 PM",
    contact: "+91 98234 55678",
    address: "Plot 12, Central Avenue, Sitabuldi, Nagpur",
    rating: 4.6,
    reviews: 98,
  },
  {
    name: "Elite Touch",
    quote: "Elegance with perfection.",
    image: "/images/A3.avif",
    openingTime: "9:30 AM",
    closingTime: "8:30 PM",
    contact: "+91 99321 11234",
    address: "Shop No. 5, Trimurti Nagar Main Road, Nagpur",
    rating: 4.7,
    reviews: 121,
  },
  {
    name: "Chic Studio",
    quote: "Trendy styles, timeless looks.",
    image: "/images/A4.jpg",
    openingTime: "10:00 AM",
    closingTime: "9:00 PM",
    contact: "+91 97654 88765",
    address: "1st Floor, Galaxy Complex, Ramdaspeth, Nagpur",
    rating: 4.5,
    reviews: 88,
  },
  {
    name: "The Royal Salon",
    quote: "Where beauty meets royalty.",
    image: "/images/A5.avif",
    openingTime: "9:00 AM",
    closingTime: "10:00 PM",
    contact: "+91 98450 66770",
    address: "Shop 7, Empress Mall, Near Cotton Market, Nagpur",
    rating: 4.9,
    reviews: 204,
  },
  {
    name: "GlowUp Lounge",
    quote: "Shine with confidence.",
    image: "/images/A6.jpg",
    openingTime: "9:30 AM",
    closingTime: "8:30 PM",
    contact: "+91 98122 44356",
    address: "Plot 3, Laxmi Nagar Square, ",
    rating: 4.4,
    reviews: 73,
  },
  {
    name: "Velvet Touch",
    quote: "Soft, sleek & sophisticated.",
    image: "/images/A7.jpg",
    openingTime: "10:00 AM",
    closingTime: "9:30 PM",
    contact: "+91 97777 22449",
    address: "Shop 9, Eternity Mall, Variety Square, Nagar",
    rating: 4.6,
    reviews: 110,
  },
  {
    name: "The Glam Room",
    quote: "Glamour in every detail.",
    image: "/images/A9.jpg",
    openingTime: "9:00 AM",
    closingTime: "8:00 PM",
    contact: "+91 99012 55689",
    address: "Ground Floor, Poonam Chambers, Sadar, jalna",
    rating: 4.8,
    reviews: 134,
  },
];

const SalonShowcase = () => {
  const navigate = useNavigate();

  return (
    <div className="salon-showcase">
      <h1 className="page-title">Near By Salons</h1>

      <div className="salon-grid">
        {salons.map((salon, index) => (
          <div key={index} className="salon-card">
            
            {/* Rating badge clickable */}
            <div
              className="rating-badge"
              onClick={() =>
                navigate(`/salon/${encodeURIComponent(salon.name)}`)
              }
              style={{ cursor: "pointer" }}
            >
              ⭐ {salon.rating} ({salon.reviews})
            </div>

            <img src={salon.image} alt={salon.name} />

            <div className="salon-card-content">
              <h2 className="salon-name">{salon.name}</h2>
              <p className="salon-quote">{salon.quote}</p>

              <p className="salon-timing">
                <strong>🕒</strong> {salon.openingTime} – {salon.closingTime}
              </p>

              <p className="salon-contact">
                <strong>📞</strong> {salon.contact}
              </p>

              <p className="salon-address">
                <strong>📍</strong> {salon.address}
              </p>

              <button
                className="view-services-btn"
                onClick={() =>
                  navigate(`/salon/${encodeURIComponent(salon.name)}`)
                }
              >
                View Services
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalonShowcase;
