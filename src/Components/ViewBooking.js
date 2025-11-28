// ViewBooking.jsx
import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaClock,
  FaCalendarAlt,
  FaChevronRight,
  FaChevronDown,
  FaStar,
  FaRegStar,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ViewBooking.css";

export default function ViewBooking() {
  const initialBookings = [
    {
      id: 1,
      salonImage:
        "https://i.pinimg.com/736x/f6/05/8e/f6058ed6b28cb2156069f89f32f36866.jpg",
      salonName: "Glamour Studio Salon",
      serviceName: "Hair Spa & Styling",
      price: 1500,
      discount: "20%",
      location: "Dharampeth, Nagpur",
      ownerContact: "+91 98765 43210",
      serviceDate: "2025-11-05",
      serviceTime: "16:30",
      displayServiceTime: "04:30 PM",
      status: "Confirmed",
      ownerStatus: "Owner confirmed your booking ✅",
      completed: false,

      rating: 0,
      review: "",

      rescheduledDate: "",
      rescheduledTime: "",
      previousDate: "",
      previousTime: "",

      cancelledAt: "",

      openingTime: "09:00",
      closingTime: "20:00",

      paymentMode: "20%",
      amountPaid: null,

      refundAmount: 0,
      refundStatus: "",
      refundMessage: "",
    },

    {
      id: 2,
      salonImage: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      salonName: "Blush & Co",
      serviceName: "Facial and Clean-Up",
      price: 800,
      discount: "10%",
      location: "Sitabuldi, Nagpur",
      ownerContact: "+91 91234 56780",
      serviceDate: "2025-10-10",
      serviceTime: "11:00",
      displayServiceTime: "11:00 AM",
      status: "Completed",
      ownerStatus: "Service completed ✔️",
      completed: true,

      rating: 0,
      review: "",
      rescheduledDate: "",
      rescheduledTime: "",
      previousDate: "",
      previousTime: "",

      cancelledAt: "",

      openingTime: "10:00",
      closingTime: "19:00",

      paymentMode: "100%",
      amountPaid: null,

      refundAmount: 0,
      refundStatus: "",
      refundMessage: "",
    },

    {
      id: 3,
      salonImage:
        "https://i.pinimg.com/736x/57/2e/ef/572eeffdc845a079d147bd2e4d8e42a8.jpg",
      salonName: "Urban Cuts",
      serviceName: "Men's Haircut & Beard",
      price: 450,
      discount: "5%",
      location: "Ram Nagar, Nagpur",
      ownerContact: "+91 99876 54321",
      serviceDate: "2025-12-01",
      serviceTime: "14:00",
      displayServiceTime: "02:00 PM",
      status: "Confirmed",
      ownerStatus: "Owner confirmed your booking ✅",
      completed: false,

      rating: 0,
      review: "",

      rescheduledDate: "",
      rescheduledTime: "",
      previousDate: "",
      previousTime: "",

      cancelledAt: "",

      openingTime: "09:30",
      closingTime: "18:30",

      paymentMode: "50%",
      amountPaid: null,

      refundAmount: 0,
      refundStatus: "",
      refundMessage: "",
    },
  ];

  // Auto calculate the amount paid
  const initBookings = initialBookings.map((b) => {
    if (b.amountPaid == null) {
      if (b.paymentMode === "20%") b.amountPaid = Math.round(b.price * 0.2);
      else if (b.paymentMode === "50%") b.amountPaid = Math.round(b.price * 0.5);
      else b.amountPaid = b.price;
    }
    return b;
  });

  const SLOT_MINUTES = 30;

  const [bookings, setBookings] = useState(initBookings);
  const [expandedId, setExpandedId] = useState(null);
  const [showCancelModalFor, setShowCancelModalFor] = useState(null);
  const [showRescheduleFor, setShowRescheduleFor] = useState(null);
  const [showReviewFor, setShowReviewFor] = useState(null);

  const toggleExpand = (id) =>
    setExpandedId((prev) => (prev === id ? null : id));

  // format cancel date/time
  const formatDateTime = () => {
    const d = new Date();
    let dd = String(d.getDate()).padStart(2, "0");
    let mm = String(d.getMonth() + 1).padStart(2, "0");
    let yyyy = d.getFullYear();

    let hours = d.getHours();
    let minutes = String(d.getMinutes()).padStart(2, "0");
    let suffix = hours >= 12 ? "PM" : "AM";
    hours = ((hours + 11) % 12) + 1;

    return `${dd}-${mm}-${yyyy} • ${hours}:${minutes} ${suffix}`;
  };

  // CANCEL
  const confirmCancel = (id) => {
    const cancelTime = formatDateTime();

    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: "Cancel Requested",
              ownerStatus: "Waiting for owner to confirm ⏳",
            }
          : b
      )
    );

    setShowCancelModalFor(null);
    setExpandedId(null);

    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) => {
          if (b.id !== id) return b;

          const total = b.price;
          const cancelCharge = Math.round(total * 0.2);

          let refund = 0;
          let msg = "";

          if (b.paymentMode === "20%") {
            refund = 0;
            msg = "No refund — 20% advance equals cancellation charge.";
          } else if (b.paymentMode === "50%") {
            refund = Math.max(0, b.amountPaid - cancelCharge);
            msg = `20% fee deducted (₹${cancelCharge}). Refund ₹${refund}.`;
          } else {
            refund = Math.round(total * 0.8);
            msg = `20% cancellation fee deducted. Refund ₹${refund}.`;
          }

          return {
            ...b,
            status: "Cancelled ✅",
            ownerStatus: "Owner approved cancellation ❌",
            cancelledAt: cancelTime,
            refundAmount: refund,
            refundStatus: refund > 0 ? "Pending" : "Success",
            refundMessage: msg,
            // do not remove existing fields
          };
        })
      );

      setTimeout(() => {
        setBookings((prev) =>
          prev.map((b) =>
            b.id === id ? { ...b, refundStatus: "Success" } : b
          )
        );
      }, 1500);
    }, 1500);
  };

  // Generate slots
  const generateSlots = (open, close, step = SLOT_MINUTES) => {
    const [oh, om] = open.split(":").map(Number);
    const [ch, cm] = close.split(":").map(Number);

    const slots = [];
    let cur = new Date();
    cur.setHours(oh, om, 0, 0);

    const end = new Date();
    end.setHours(ch, cm, 0, 0);

    while (cur <= end) {
      let hh = String(cur.getHours()).padStart(2, "0");
      let mm = String(cur.getMinutes()).padStart(2, "0");
      slots.push(`${hh}:${mm}`);
      cur.setMinutes(cur.getMinutes() + step);
    }

    return slots;
  };

  // RESCHEDULE
  const saveReschedule = (id, date, time) => {
    const b = bookings.find((x) => x.id === id);

    const slots = generateSlots(b.openingTime, b.closingTime);
    if (!slots.includes(time)) {
      alert("Choose a valid salon timing slot!");
      return;
    }

    setBookings((prev) =>
      prev.map((x) =>
        x.id === id
          ? {
              ...x,
              status: "Reschedule Requested",
              ownerStatus: "Waiting for approval ⏳",
              previousDate: x.serviceDate,
              previousTime: x.serviceTime,
              rescheduledDate: date,
              rescheduledTime: time,
            }
          : x
      )
    );

    setShowRescheduleFor(null);
    setExpandedId(null);

    setTimeout(() => {
      setBookings((prev) =>
        prev.map((x) =>
          x.id === id
            ? {
                ...x,
                status: "Rescheduled ✅",
                ownerStatus: "Owner approved reschedule ✔️",
                serviceDate: x.rescheduledDate,
                serviceTime: x.rescheduledTime,
                displayServiceTime: formatDisplay(x.rescheduledTime),
                rescheduledDate: "",
                rescheduledTime: "",
              }
            : x
        )
      );
    }, 1500);
  };

  const formatDisplay = (t) => {
    if (!t) return "";
    let [hh, mm] = t.split(":").map(Number);
    let suffix = hh >= 12 ? "PM" : "AM";
    let hour = ((hh + 11) % 12) + 1;
    return `${hour}:${mm} ${suffix}`;
  };

  // ---------- SAVE REVIEW ----------
  const saveReview = (id, rating, reviewText) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, rating, review: reviewText } : b
      )
    );
    setShowReviewFor(null);
    setExpandedId(null);
    alert("Thanks for your review!");
  };

  // render stars helper
  const renderStars = (rating) => {
    const arr = [];
    for (let i = 1; i <= 5; i++) {
      arr.push(
        i <= rating ? <FaStar key={i} color="#FED067" /> : <FaRegStar key={i} color="#777" />
      );
    }
    return arr;
  };

  return (
    <div className="view-booking-page">
      <div className="container">
        <h2 className="fw-bold mb-4" style={{ color: "#FED067" }}>
          My Bookings
        </h2>

        {bookings.map((b) => (
          <div key={b.id} className="booking-card mb-4 p-3">

            {/* TOP SECTION */}
            <div className="d-flex align-items-center">
              <img
                src={b.salonImage}
                className="booking-thumb"
                alt=""
              />

              <div className="ms-3 booking-info">
                <h5>{b.salonName}</h5>
                <div>{b.serviceName}</div>

                <div className="mt-1">
                  <strong>₹{b.price}</strong>{" "}
                  <small>({b.discount} off)</small>
                </div>

                <div className="d-flex align-items-center mt-2" style={{ color: "#FED067" }}>
                  <FaCalendarAlt className="me-2" />
                  {b.serviceDate}
                  <FaClock className="ms-3 me-2" />
                  {b.displayServiceTime || formatDisplay(b.serviceTime)}
                </div>
              </div>

              {/* STATUS + EXPAND */}
              <div className="ms-auto text-end">
                <span
                  className="status-badge"
                  style={{
                    background:
                      b.status.includes("Cancel") ? "#ff4d4d" : "#FED067",
                    color:
                      b.status.includes("Cancel") ? "#fff" : "#000",
                  }}
                >
                  {b.status}
                </span>

                <div className="small mt-1" style={{ color: "#FED067" }}>
                  {b.ownerStatus}
                </div>

                <button
                  className="expand-icon-btn mt-1"
                  onClick={() => toggleExpand(b.id)}
                >
                  {expandedId === b.id ? <FaChevronDown /> : <FaChevronRight />}
                </button>
              </div>
            </div>

            {/* EXPANDED DETAILS */}
            {expandedId === b.id && (
              <div className="booking-details">

                {/* SALON INFO */}
                <h6>
                  <FaMapMarkerAlt className="me-2" /> {b.location}
                </h6>
                <h6>
                  <strong>Contact:</strong> {b.ownerContact}
                </h6>
                <h6 className="mt-1">
                  <strong>Salon Timings:</strong> {b.openingTime} - {b.closingTime}
                </h6>

                <hr />

                {/* PAYMENT */}
                <div className="payment-refund-box">
                  <div>
                    <strong>Payment Mode:</strong> {b.paymentMode}
                  </div>
                  <div>
                    <strong>Amount Paid:</strong> ₹{b.amountPaid} ({b.paymentMode})
                  </div>

                  {b.cancelledAt && (
                    <div className="text-danger mt-2">
                      <strong>Cancelled On:</strong> {b.cancelledAt}
                    </div>
                  )}

                  {b.previousDate && (
                    <div className="text-info mt-2">
                      <strong>Rescheduled From:</strong>{" "}
                      {b.previousDate} at {formatDisplay(b.previousTime)}
                    </div>
                  )}

                  {b.rescheduledDate && (
                    <div className="text-warning mt-1">
                      <strong>Rescheduled To:</strong>{" "}
                      {b.rescheduledDate} at {formatDisplay(b.rescheduledTime)}
                    </div>
                  )}

                  {b.status.includes("Cancelled") && (
                    <>
                      <div className="mt-3">
                        <strong>Refund:</strong> ₹{b.refundAmount}
                      </div>
                      <div>
                        <strong>Status:</strong>{" "}
                        <span>{b.refundStatus}</span>
                      </div>
                      <div className="small text-secondary mt-1">
                        {b.refundMessage}
                      </div>
                    </>
                  )}
                </div>

                {/* ACTION BUTTONS */}
                {/* Show Cancel & Reschedule only when NOT completed and NOT cancelled */}
                {!b.completed &&
                  !b.status.includes("Cancelled") &&
                  !b.status.includes("Reschedule Requested") && (
                    <div className="booking-actions mt-3">
                      <button
                        className="btn btn-outline-warning"
                        onClick={() => setShowCancelModalFor(b.id)}
                      >
                        Cancel
                      </button>

                      <button
                        className="btn btn-warning"
                        onClick={() => setShowRescheduleFor(b.id)}
                      >
                        Reschedule
                      </button>
                    </div>
                  )}

                {/* Show Rate & Review only when booking is Completed or Cancelled */}
                {(b.completed || b.status.includes("Cancelled")) && (
                  <div className="mt-3">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-outline-warning"
                        onClick={() => setShowReviewFor(b.id)}
                      >
                        Rate & Review
                      </button>
                      <div>{renderStars(b.rating)}</div>
                    </div>

                    {b.review && (
                      <div className="mt-2 small text-secondary">
                        <em>{b.review}</em>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* CANCEL MODAL */}
        {showCancelModalFor && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h5 className="text-warning">Cancel Booking</h5>
              <p>Are you sure you want to cancel this booking?</p>

              <div className="text-end mt-3">
                <button
                  className="btn btn-secondary me-2"
                  onClick={() => setShowCancelModalFor(null)}
                >
                  No
                </button>

                <button
                  className="btn btn-warning"
                  onClick={() => confirmCancel(showCancelModalFor)}
                >
                  Yes, Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* RESCHEDULE MODAL */}
        {showRescheduleFor && (
          <RescheduleModal
            booking={bookings.find((b) => b.id === showRescheduleFor)}
            onClose={() => setShowRescheduleFor(null)}
            onSave={saveReschedule}
            slotsGenerator={generateSlots}
          />
        )}

        {/* REVIEW MODAL */}
        {showReviewFor && (
          <ReviewModal
            booking={bookings.find((b) => b.id === showReviewFor)}
            onClose={() => setShowReviewFor(null)}
            onSave={(rating, reviewText) => saveReview(showReviewFor, rating, reviewText)}
          />
        )}
      </div>
    </div>
  );
}

/* -------------------- RESCHEDULE MODAL -------------------- */
function RescheduleModal({ booking, onClose, onSave, slotsGenerator }) {
  const [date, setDate] = useState(booking.serviceDate);
  const [time, setTime] = useState("");

  const slots = slotsGenerator(booking.openingTime, booking.closingTime);

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h5 className="text-warning">Reschedule Booking</h5>

        <label className="mt-2">Date</label>
        <input
          type="date"
          value={date}
          className="form-control"
          onChange={(e) => setDate(e.target.value)}
        />

        <label className="mt-3">Select Time Slot</label>
        <select
          value={time}
          className="form-select"
          onChange={(e) => setTime(e.target.value)}
        >
          <option value="">Choose Slot</option>
          {slots.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <div className="text-end mt-3">
          <button className="btn btn-secondary me-2" onClick={onClose}>
            Close
          </button>
          <button
            className="btn btn-warning"
            onClick={() => onSave(booking.id, date, time)}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------- REVIEW MODAL -------------------- */
function ReviewModal({ booking, onClose, onSave }) {
  const [rating, setRating] = useState(booking?.rating || 0);
  const [reviewText, setReviewText] = useState(booking?.review || "");

  const handleStarClick = (i) => setRating(i);

  if (!booking) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h5 className="text-warning">Write a Review</h5>
        <div className="mb-2 small text-white">
          {booking.salonName} - {booking.serviceName}
        </div>

        <div className="rating-stars mb-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className={`star ${i <= rating ? "active" : ""}`}
              onClick={() => handleStarClick(i)}
              style={{
                color: i <= rating ? "#FED067" : "#9c1616ff",
                cursor: "pointer",
                fontSize: "20px",
                marginRight: "5px",
              }}
            >
              {i <= rating ? <FaStar /> : <FaRegStar />}
            </span>
          ))}
        </div>

        <textarea
          className="form-control mb-3"
          rows="4"
          placeholder="Write your review..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          style={{
            backgroundColor: "#e2d8d8ff",
            color: "rgba(5, 4, 4, 1)",
            border: "1px solid #555",
          }}
        />

        <div className="d-flex justify-content-end">
          <button className="btn btn-secondary me-2" onClick={onClose}>
            Close
          </button>
          <button
            className="btn btn-warning"
            onClick={() => onSave(rating, reviewText)}
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
}

/* FORMAT TIME DISPLAY */
function formatDisplay(t) {
  if (!t) return "";
  const [hh, mm] = t.split(":").map(Number);
  const suffix = hh >= 12 ? "PM" : "AM";
  const hour12 = ((hh + 11) % 12) + 1;
  return `${hour12}:${mm} ${suffix}`;
}
