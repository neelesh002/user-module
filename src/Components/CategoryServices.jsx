// src/Components/CategoryServices.jsx

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, X } from "lucide-react";
import "./CategoryServices.css";

/* SERVICE DURATIONS */
const SERVICE_DURATIONS = {
  Haircut: 30,
  "Hair Coloring": 55,
  Facial: 40,
  Manicure: 25,
  Pedicure: 35,
  Massage: 60,
  Makeup: 90,
  "Hair Spa": 45,
};

/* TIME HELPERS */
const todayISO = () => new Date().toISOString().split("T")[0];

const minutesToLabel = (min) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const hr12 = h % 12 || 12;
  return `${hr12}:${m.toString().padStart(2, "0")} ${ampm}`;
};

const minutesTo24 = (min) => {
  const h = Math.floor(min / 60).toString().padStart(2, "0");
  const m = (min % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
};

const generateSlots = (duration, dateISO) => {
  const opening = 9 * 60;
  const closing = 21 * 60;
  const gap = 5;
  const interval = duration + gap;

  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isToday = dateISO === todayISO();

  const slots = [];
  for (let t = opening; t <= closing - duration; t += interval) {
    if (isToday && t <= nowMin) continue;
    slots.push({
      value: minutesTo24(t),
      label: minutesToLabel(t),
    });
  }
  return slots;
};

export default function CategoryServices() {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category || "");
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState(todayISO());
  const [selectedSlot, setSelectedSlot] = useState("");
  const [wishlistIds, setWishlistIds] = useState([]);
  const [showModal, setShowModal] = useState(null);
  const [slots, setSlots] = useState([]);

  /* ALL SERVICES */
  const allServices = [
    { id: 1, category: "Haircut", name: "Haircut", price: 400, desc: "Stylish haircut to suit your look.", image: "/images/A10.jpg" },
    { id: 2, category: "Hair Coloring", name: "Hair Coloring", price: 1200, desc: "Premium coloring.", image: "/images/A11.jpg" },
    { id: 3, category: "Facial", name: "Facial", price: 800, desc: "Glow with professional facial.", image: "/images/A12.jpg" },
    { id: 4, category: "Manicure", name: "Manicure", price: 500, desc: "Hand care & nourishment.", image: "/images/A13.jpg" },
    { id: 5, category: "Pedicure", name: "Pedicure", price: 600, desc: "Relaxing foot care.", image: "/images/A14.jpg" },
    { id: 6, category: "Massage", name: "Massage", price: 1000, desc: "Deep relaxation therapy.", image: "/images/A15.jpg" },
    { id: 7, category: "Makeup", name: "Makeup", price: 1500, desc: "Perfect makeup finish.", image: "/images/A16.jpg" },
    { id: 8, category: "Hair Spa", name: "Hair Spa", price: 900, desc: "Deep nourishment spa.", image: "/images/A17.jpg" },
  ];

  const filtered = allServices.filter((s) =>
    s.category.toLowerCase().includes(decodedCategory.toLowerCase())
  );

  /* LOAD WISHLIST */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlistIds(saved.map((x) => x.name));
  }, []);

  /* OPEN MODAL */
  const openModal = (service, type) => {
    setShowModal({ ...service, action: type });

    const duration = SERVICE_DURATIONS[service.name];
    setSlots(generateSlots(duration, todayISO()));

    setSelectedDate(todayISO());
    setSelectedSlot("");
  };

  /* WHEN CHANGE DATE */
  useEffect(() => {
    if (!showModal) return;
    const duration = SERVICE_DURATIONS[showModal.name];
    setSlots(generateSlots(duration, selectedDate));
  }, [selectedDate]);

  /* CONFIRM BOOK */
  const confirmBook = () => {
    if (!selectedSlot) return alert("Select slot first!");
    navigate("/payment", {
      state: {
        services: [
          {
            name: showModal.name,
            salon: "Luxury Cuts",
            desc: showModal.desc,
            price: showModal.price,
            image: showModal.image,
            date: selectedDate,
            time: selectedSlot,
          },
        ],
      },
    });
  };

  /* ADD TO CART */
  const confirmCart = () => {
    if (!selectedSlot) return alert("Select slot first!");
    const curr = JSON.parse(localStorage.getItem("cart") || "[]");
    curr.push({
      name: showModal.name,
      salon: "Luxury Cuts",
      desc: showModal.desc,
      price: showModal.price,
      image: showModal.image,
      date: selectedDate,
      time: selectedSlot,
    });
    localStorage.setItem("cart", JSON.stringify(curr));
    navigate("/cart");
  };

  /* WISHLIST */
  const toggleWishlist = (s) => {
    const saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const idx = saved.findIndex((x) => x.name === s.name);

    if (idx === -1) {
      saved.push(s);
    } else {
      saved.splice(idx, 1);
    }

    localStorage.setItem("wishlist", JSON.stringify(saved));
    setWishlistIds(saved.map((x) => x.name));
  };

  return (
    <div className="nc-wrapper">

      <div className="nc-header">
        <h1>{decodedCategory} Services</h1>
        <p>Premium services curated for you</p>
      </div>

      <div className="nc-grid">
        {filtered.map((s) => (
          <div className="nc-card" key={s.id}>
            <img src={s.image} alt={s.name} />

            <div className="nc-body">
              <h3>{s.name}</h3>
              <p className="nc-desc">{s.desc}</p>
              <p className="nc-dur">Duration: {SERVICE_DURATIONS[s.name]} min</p>
              <p className="nc-price">₹{s.price}</p>

              <div className="nc-actions">
                <button className="nc-book" onClick={() => openModal(s, "book")}>
                  Book Now
                </button>

                <button className="nc-cart" onClick={() => openModal(s, "cart")}>
                  Add to Cart
                </button>

                <button
                  className={`nc-wish ${wishlistIds.includes(s.name) ? "liked" : ""}`}
                  onClick={() => toggleWishlist(s)}
                >
                  <Heart
                    size={20}
                    fill={wishlistIds.includes(s.name) ? "#fed067" : "none"}
                    stroke={wishlistIds.includes(s.name) ? "#fed067" : "currentColor"}
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="nc-modal">
          <div className="nc-modal-box">
            <button className="nc-close" onClick={() => setShowModal(null)}>
              <X size={22} />
            </button>

            <h2>{showModal.name}</h2>

            <label>Select Date</label>
            <input
              type="date"
              value={selectedDate}
              min={todayISO()}
              onChange={(e) => setSelectedDate(e.target.value)}
            />

            <label>Select Slot</label>
            <div className="nc-slots">
              {slots.map((slot) => (
                <button
                  key={slot.value}
                  className={`nc-slot ${selectedSlot === slot.value ? "sel" : ""}`}
                  onClick={() => setSelectedSlot(slot.value)}
                >
                  {slot.label}
                </button>
              ))}
            </div>

            <div className="nc-modal-actions">
              <button className="nc-cancel" onClick={() => setShowModal(null)}>
                Cancel
              </button>

              {showModal.action === "cart" ? (
                <button className="nc-confirm" onClick={confirmCart}>
                  Add to Cart
                </button>
              ) : (
                <button className="nc-confirm" onClick={confirmBook}>
                  Proceed to Pay
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
