import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, X } from "lucide-react";
import "./SalonServices.css";

/* ---------- service durations (in minutes) ---------- */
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

/* ---------- Salon opening/closing time ---------- */
const SALON_TIMINGS = {
  "Luxury Cuts": { opening: "9:00 AM", closing: "9:00 PM" },
  "Urban Glow": { opening: "10:00 AM", closing: "8:00 PM" },
  "Elite Touch": { opening: "9:30 AM", closing: "8:30 PM" },
  "Chic Studio": { opening: "10:00 AM", closing: "9:00 PM" },
};

/* ---------- Helpers ---------- */
const parseAmPmToMinutes = (timeStr) => {
  const [time, ampm] = timeStr.split(" ");
  const [hStr, mStr] = time.split(":");
  let h = Number(hStr);
  const m = Number(mStr || 0);
  if (ampm.toUpperCase() === "PM" && h !== 12) h += 12;
  if (ampm.toUpperCase() === "AM" && h === 12) h = 0;
  return h * 60 + m;
};

const minutesToTime24 = (minutes) => {
  const hh = Math.floor(minutes / 60).toString().padStart(2, "0");
  const mm = (minutes % 60).toString().padStart(2, "0");
  return `${hh}:${mm}`;
};

const minutesToLabel = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m.toString().padStart(2, "0")} ${ampm}`;
};

const todayISO = () => new Date().toISOString().split("T")[0];

/* =======================================================
   SLOT GENERATOR — service duration + 5 minute break
======================================================= */
const generateSlots = ({ openingStr, closingStr, durationMin, dateISO }) => {
  const slots = [];

  const openingMin = parseAmPmToMinutes(openingStr);
  const closingMin = parseAmPmToMinutes(closingStr);

  const extraGap = 5;
  const slotInterval = durationMin + extraGap;

  const lastStart = closingMin - durationMin;
  if (lastStart < openingMin) return slots;

  const now = new Date();
  const today = todayISO();
  let nowMinutes = null;

  if (dateISO === today) {
    nowMinutes = now.getHours() * 60 + now.getMinutes();
  }

  for (let t = openingMin; t <= lastStart; t += slotInterval) {
    if (nowMinutes !== null && t <= nowMinutes) continue;

    slots.push({
      value: minutesToTime24(t),
      label: minutesToLabel(t),
      startMin: t,
    });
  }

  return slots;
};

/* =======================================================
   MAIN COMPONENT
======================================================= */
export default function SalonServices({ addToWishlist: parentAddToWishlist }) {
  const { salonName } = useParams();
  const decodedSalonName = decodeURIComponent(salonName || "Luxury Cuts");
  const navigate = useNavigate();

  const [bookingService, setBookingService] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartModalService, setCartModalService] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [slotLoading, setSlotLoading] = useState(false);

  const serviceInfo = [
    { id: 1, name: "Haircut", price: 400, desc: "Stylish haircut to suit your look." },
    { id: 2, name: "Hair Coloring", price: 1200, desc: "Trendy shades with premium quality color." },
    { id: 3, name: "Facial", price: 800, desc: "Glow with our professional facials." },
    { id: 4, name: "Manicure", price: 500, desc: "Nourish and pamper your hands." },
    { id: 5, name: "Pedicure", price: 600, desc: "Relaxing pedicure for tired feet." },
    { id: 6, name: "Massage", price: 1000, desc: "Full body relaxation therapy." },
    { id: 7, name: "Makeup", price: 1500, desc: "Perfect makeup for every occasion." },
    { id: 8, name: "Hair Spa", price: 900, desc: "Deep nourishment and relaxation for your hair." },
  ];

  const salonImages = {
    "Luxury Cuts": [
      "/images/A10.jpg", "/images/A11.jpg", "/images/A12.jpg", "/images/A13.jpg",
      "/images/A14.jpg", "/images/A15.jpg", "/images/A16.jpg", "/images/A17.jpg",
    ],
  };

  const selectedImages = salonImages[decodedSalonName] || salonImages["Luxury Cuts"];

  /* Load Wishlist IDs */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
      const ids = saved.map((it) => `${it.salon}__${it.name}`);
      setWishlistIds(ids);
    } catch {
      setWishlistIds([]);
    }
  }, []);

  const serviceKey = (salon, name) => `${salon}__${name}`;

  /* ======================================================
       WISHLIST — FIXED (added duration)
  ====================================================== */
  const toggleWishlist = (serviceObj, imagePath) => {
    const key = serviceKey(decodedSalonName, serviceObj.name);

    try {
      const existing = JSON.parse(localStorage.getItem("wishlist") || "[]");
      const idx = existing.findIndex(
        (it) => it.salon === decodedSalonName && it.name === serviceObj.name
      );

      if (idx === -1) {
        const item = {
          salon: decodedSalonName,
          name: serviceObj.name,
          price: `₹${serviceObj.price}`,
          priceValue: serviceObj.price,
          desc: serviceObj.desc,
          image: imagePath,
          duration: SERVICE_DURATIONS[serviceObj.name] || 30   // ⭐ FIX
        };

        existing.push(item);
        localStorage.setItem("wishlist", JSON.stringify(existing));
        setWishlistIds((prev) => [...prev, key]);

        if (typeof parentAddToWishlist === "function") parentAddToWishlist(item);
      } else {
        existing.splice(idx, 1);
        localStorage.setItem("wishlist", JSON.stringify(existing));
        setWishlistIds((prev) => prev.filter((p) => p !== key));
      }
    } catch (err) {
      console.error("Wishlist error:", err);
    }
  };

  /* ======================================================
       ADD TO CART — FIXED
  ====================================================== */
  const openAddToCartModal = (serviceObj, imagePath) => {
    setCartModalService({
      ...serviceObj,
      image: imagePath,
      salon: decodedSalonName,
      duration: SERVICE_DURATIONS[serviceObj.name] || 30  // ⭐ FIX
    });
    setSelectedDate(todayISO());
    setSelectedTime("");
    setAvailableSlots([]);
  };

  /* ======================================================
       BOOK NOW — FIXED (duration already correct)
  ====================================================== */
  const openBookNowModal = (serviceObj, imagePath) => {
    setBookingService({
      ...serviceObj,
      image: imagePath,
      salon: decodedSalonName,
      duration: SERVICE_DURATIONS[serviceObj.name] || 30   // ⭐ FIX
    });
    setSelectedDate(todayISO());
    setSelectedTime("");
    setAvailableSlots([]);
  };


  /* SLOT HANDLING */
  useEffect(() => {
    const targetService = bookingService || cartModalService;
    if (!targetService || !selectedDate) {
      setAvailableSlots([]);
      return;
    }

    setSlotLoading(true);

    const timing = SALON_TIMINGS[decodedSalonName] || {
      opening: "9:00 AM",
      closing: "9:00 PM"
    };

    const duration = targetService.duration || SERVICE_DURATIONS[targetService.name] || 30;

    const slots = generateSlots({
      openingStr: timing.opening,
      closingStr: timing.closing,
      durationMin: duration,
      dateISO: selectedDate,
    });

    setAvailableSlots(slots);
    setSlotLoading(false);
  }, [bookingService, cartModalService, selectedDate, decodedSalonName]);


  /* ======================================================
        CONFIRM ADD TO CART — FULL FIX
  ====================================================== */
  const confirmAddToCart = () => {
    if (!cartModalService) return;
    if (!selectedDate || !selectedTime) {
      alert("Please choose date & slot.");
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem("cart") || "[]");

      const already = existing.some(
        (it) =>
          it.name === cartModalService.name &&
          it.salon === cartModalService.salon &&
          it.date === selectedDate &&
          it.time === selectedTime
      );

      if (already) {
        alert("This service already exists for this date & time.");
      } else {
        const toAdd = {
          salon: cartModalService.salon,
          name: cartModalService.name,
          price: `₹${cartModalService.price}`,
          priceValue: cartModalService.price,
          desc: cartModalService.desc,
          image: cartModalService.image,
          date: selectedDate,
          time: selectedTime,
          duration: cartModalService.duration || SERVICE_DURATIONS[cartModalService.name] || 30  // ⭐ FIX
        };

        existing.push(toAdd);
        localStorage.setItem("cart", JSON.stringify(existing));

        alert(`${toAdd.name} added to cart.`);
        setCartModalService(null);

        window.dispatchEvent(new Event("storage"));
      }
    } catch (err) {
      console.error("Cart error:", err);
    }
  };


  /* ======================================================
        CONFIRM BOOK NOW — FIXED
  ====================================================== */
  const confirmBookNow = () => {
    if (!bookingService) return;
    if (!selectedDate || !selectedTime) {
      alert("Please choose slot.");
      return;
    }

    const obj = {
      id: bookingService.id,
      salon: decodedSalonName,
      name: bookingService.name,
      desc: bookingService.desc,
      price: bookingService.price,
      image: bookingService.image,
      date: selectedDate,
      time: selectedTime,
      duration: bookingService.duration,
    };

    navigate("/payment", { state: { services: [obj] } });
  };

  return (
    <div className="salon-services">

      <div className="services-header">
        <h1>{decodedSalonName} — Our Services</h1>
        <p>Experience luxury and comfort — tailored for you.</p>
      </div>

      <div className="services-grid">
        {serviceInfo.map((s, index) => {
          const img = selectedImages[index] || selectedImages[0];
          const key = serviceKey(decodedSalonName, s.name);
          const liked = wishlistIds.includes(key);

          return (
            <div key={s.id} className="service-card">
              <img src={img} alt={s.name} />
              <div className="service-content">
                <h2>{s.name}</h2>
                <p>{s.desc}</p>

                <p className="service-duration">
                  Duration: {SERVICE_DURATIONS[s.name]} minutes
                </p>

                <p className="service-price">₹{s.price}</p>

                <div className="btn-group">
                  <button
                    className="book-now-btn"
                    onClick={() => openBookNowModal(s, img)}
                  >
                    Book Now
                  </button>

                  <button
                    className="add-to-cart-btn"
                    onClick={() => openAddToCartModal(s, img)}
                  >
                    Add to Cart
                  </button>

                  <button
                    className={`wishlist-btn ${liked ? "liked" : ""}`}
                    onClick={() => toggleWishlist(s, img)}
                  >
                    <Heart
                      size={20}
                      fill={liked ? "#fed067" : "none"}
                      stroke={liked ? "#fed067" : "currentColor"}
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* BOOK NOW MODAL */}
      {bookingService && (
        <div className="booking-modal">
          <div className="booking-content">
            <button className="close-btn" onClick={() => setBookingService(null)}>
              <X size={20} />
            </button>
            <h2>Book {bookingService.name}</h2>
            <p>Select date & slot:</p>

            <input
              type="date"
              min={todayISO()}
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value < todayISO()) {
                  alert("Invalid date");
                  return;
                }
                setSelectedDate(e.target.value);
                setSelectedTime("");
              }}
            />

            <div className="slots-section">
              {slotLoading ? (
                <p>Loading slots…</p>
              ) : availableSlots.length === 0 ? (
                <p className="no-slots">No available slots</p>
              ) : (
                <div className="slots-grid">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot.value}
                      className={`slot-btn ${selectedTime === slot.value ? "selected" : ""}`}
                      onClick={() => setSelectedTime(slot.value)}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setBookingService(null)}>
                Cancel
              </button>
              <button className="btn-gold" onClick={confirmBookNow}>
                Proceed to Pay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD TO CART MODAL */}
      {cartModalService && (
        <div className="booking-modal">
          <div className="booking-content">
            <button className="close-btn" onClick={() => setCartModalService(null)}>
              <X size={20} />
            </button>
            <h2>Add {cartModalService.name}</h2>

            <input
              type="date"
              min={todayISO()}
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value < todayISO()) {
                  alert("Invalid date");
                  return;
                }
                setSelectedDate(e.target.value);
                setSelectedTime("");
              }}
            />

            <div className="slots-section">
              {slotLoading ? (
                <p>Loading slots…</p>
              ) : availableSlots.length === 0 ? (
                <p className="no-slots">No available slots</p>
              ) : (
                <div className="slots-grid">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot.value}
                      className={`slot-btn ${selectedTime === slot.value ? "selected" : ""}`}
                      onClick={() => setSelectedTime(slot.value)}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setCartModalService(null)}>
                Cancel
              </button>
              <button className="btn-gold" onClick={confirmAddToCart}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
