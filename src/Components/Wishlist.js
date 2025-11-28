import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Wishlist.css";

/* ---------- SAME DURATION + SALON TIMINGS ---------- */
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

const SALON_TIMINGS = {
  "Luxury Cuts": { opening: "9:00 AM", closing: "9:00 PM" },
  "Urban Glow": { opening: "10:00 AM", closing: "8:00 PM" },
  "Elite Touch": { opening: "9:30 AM", closing: "8:30 PM" },
  "Chic Studio": { opening: "10:00 AM", closing: "9:00 PM" },
};

/* ---------- TIME HELPERS ---------- */
const parseAmPmToMinutes = (str) => {
  const [time, ampm] = str.split(" ");
  const [hStr, mStr] = time.split(":");
  let h = Number(hStr);
  const m = Number(mStr);
  if (ampm === "PM" && h !== 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  return h * 60 + m;
};

const todayISO = () => new Date().toISOString().split("T")[0];

const minutesToLabel = (min) => {
  let h = Math.floor(min / 60);
  let m = min % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const hr12 = h % 12 === 0 ? 12 : h % 12;
  return `${hr12}:${m.toString().padStart(2, "0")} ${ampm}`;
};

const minutesTo24 = (min) => {
  let h = Math.floor(min / 60);
  let m = min % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
};

const generateSlots = ({ openingStr, closingStr, duration, dateISO }) => {
  const slots = [];
  const openMin = parseAmPmToMinutes(openingStr);
  const closeMin = parseAmPmToMinutes(closingStr);

  const interval = duration + 5; // break
  const lastStart = closeMin - duration;

  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isToday = dateISO === todayISO();

  for (let t = openMin; t <= lastStart; t += interval) {
    if (isToday && t <= nowMin) continue;
    slots.push({
      value: minutesTo24(t),
      label: minutesToLabel(t),
    });
  }

  return slots;
};

/* ========================== WISHLIST PAGE =========================== */
export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [date, setDate] = useState(todayISO());
  const [selectedSlot, setSelectedSlot] = useState("");
  const [slots, setSlots] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setWishlist(JSON.parse(localStorage.getItem("wishlist") || "[]"));
  }, []);

  const removeItem = (index) => {
    const updated = [...wishlist];
    updated.splice(index, 1);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const openDatePopup = (item, type) => {
    setSelectedItem({ ...item, action: type });
    setDate(todayISO());
    setSelectedSlot("");

    const timing = SALON_TIMINGS[item.salon];
    const duration = SERVICE_DURATIONS[item.name];

    setSlots(
      generateSlots({
        openingStr: timing.opening,
        closingStr: timing.closing,
        duration,
        dateISO: todayISO(),
      })
    );

    setShowPopup(true);
  };

  const handleDateChange = (newDate) => {
    setDate(newDate);

    const timing = SALON_TIMINGS[selectedItem.salon];
    const duration = SERVICE_DURATIONS[selectedItem.name];

    setSlots(
      generateSlots({
        openingStr: timing.opening,
        closingStr: timing.closing,
        duration,
        dateISO: newDate,
      })
    );
  };

  const confirm = () => {
    if (!selectedSlot) {
      alert("Please select a time slot");
      return;
    }

    const duration = SERVICE_DURATIONS[selectedItem.name];

    if (selectedItem.action === "book") {
      navigate("/payment", {
        state: {
          services: [
            {
              id: Date.now(),
              salon: selectedItem.salon,
              name: selectedItem.name,
              desc: selectedItem.desc,
              price: parseInt(selectedItem.price.replace("₹", "")),
              image: selectedItem.image,
              date,
              time: selectedSlot,
              duration,
            },
          ],
        },
      });
    } else {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      cart.push({
        ...selectedItem,
        date,
        time: selectedSlot,
        duration,
      });
      localStorage.setItem("cart", JSON.stringify(cart));
      navigate("/cart");
    }

    setShowPopup(false);
  };

  return (
    <div className="wishlist-page">
      <h1 className="wishlist-title">My Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <p className="wishlist-empty">Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item, index) => (
            <div className="wishlist-card" key={index}>
              <button
                className="card-remove-icon"
                onClick={() => removeItem(index)}
              >
                ✕
              </button>

              <img src={item.image} alt={item.name} className="wishlist-img" />

              <h3 className="wishlist-name">{item.name}</h3>
              <p className="wishlist-salon">Salon: {item.salon}</p>
              <p className="wishlist-desc">{item.desc}</p>

              <p className="wishlist-duration">
                Duration: {SERVICE_DURATIONS[item.name]} min
              </p>

              <p className="wishlist-price">{item.price}</p>

              <div className="wishlist-btns">
                <button
                  onClick={() => openDatePopup(item, "book")}
                  className="wish-book-btn"
                >
                  Book Now
                </button>

                <button
                  onClick={() => openDatePopup(item, "cart")}
                  className="wish-cart-btn"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Select Date & Time Slot</h3>

            <label>Date</label>
            <input
              type="date"
              value={date}
              min={todayISO()}
              onChange={(e) => handleDateChange(e.target.value)}
            />

            <label>Available Slots</label>

            {slots.length === 0 ? (
              <p className="no-slots">No slots available for this date</p>
            ) : (
              <div className="slot-grid">
                {slots.map((s) => (
                  <button
                    key={s.value}
                    className={`slot-btn ${
                      selectedSlot === s.value ? "selected" : ""
                    }`}
                    onClick={() => setSelectedSlot(s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            <div className="popup-btns">
              <button onClick={confirm}>Confirm</button>
              <button onClick={() => setShowPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
