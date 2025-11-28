import React from "react";
import { useNavigate } from "react-router-dom";
import "./Salons.css"; // make sure this file is in the same folder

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
    name: "Luxury Cuts",
    quote: "Style that defines confidence.",
    image: "/images/A1.jpg",
    openingTime: "9:00 AM",
    closingTime: "9:00 PM",
    contact: "+91 98765 43210",
    address: "Shop No. 2, Hilltop Road, Dharampeth, Nagpur",
    rating: 4.8,
    reviews: 152,
  }, {
    name: "Luxury Cuts",
    quote: "Style that defines confidence.",
    image: "/images/A1.jpg",
    openingTime: "9:00 AM",
    closingTime: "9:00 PM",
    contact: "+91 98765 43210",
    address: "Shop No. 2, Hilltop Road, Dharampeth, Nagpur",
    rating: 4.8,
    reviews: 152,
  }, {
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
  // Add more salons here with same fields as above
];

const SalonCard = ({ salon, onClick }) => (
  <div className="salons-card">
    {/* Rating badge clickable */}
    <div className="rating-badge" onClick={onClick} style={{ cursor: "pointer" }}>
      ⭐ {salon.rating} ({salon.reviews})
    </div>

    <img src={salon.image} alt={salon.name} className="salon-image" />

    <div className="salons-content">
      <h2 className="salons-name">{salon.name}</h2>
      <p className="salons-desc">{salon.quote}</p>

      <p className="salons-timing">
        🕒 <strong></strong> {salon.openingTime} – {salon.closingTime}
      </p>

      <p className="salons-contact">
        📞 <strong></strong> {salon.contact}
      </p>

      <p className="salons-address">
        📍 <strong></strong> {salon.address}
      </p>

      <button className="salons-btn" onClick={onClick}>
        View Services
      </button>
    </div>
  </div>
);

const Salons = () => {
  const navigate = useNavigate();

  const handleNavigate = (salonName) => {
    navigate(`/salon/${encodeURIComponent(salonName)}`);
  };

  return (
    <div className="salons-container">
      <h1 className="salons-title">Explore Our Salons</h1>
      <div className="salons-grid">
        {salons.map((salon, index) => (
          <SalonCard
            key={index}
            salon={salon}
            onClick={() => handleNavigate(salon.name)}
          />
        ))}
      </div>
    </div>
  );
};

export default Salons;
