import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { FaGooglePay, FaCcVisa, FaCcMastercard } from "react-icons/fa";
import "./PaymentPage.css";

export default function PaymentPage() {
  const { state } = useLocation();
  const services = state?.services || [];

  // PRICE CALCULATION
  const subtotal = services.reduce((sum, item) => {
    const price = parseFloat(item.price?.toString().replace("₹", "").trim()) || 0;
    return sum + price;
  }, 0);

  const tax = subtotal * 0.05;
  const full = subtotal + tax;

  // STATES
  const [method, setMethod] = useState("upi");
  const [payMode, setPayMode] = useState("full");

  const [upi, setUpi] = useState("");
  const [cardNo, setCardNo] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [nick, setNick] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // PAYABLE
  const payable =
    payMode === "20"
      ? (full * 0.2).toFixed(2)
      : payMode === "50"
      ? (full * 0.5).toFixed(2)
      : full.toFixed(2);

  // EXPIRY AUTO FORMAT + VALIDATION
  const handleExpiry = (e) => {
    let val = e.target.value.replace(/\D/g, ""); 

    if (val.length > 4) val = val.slice(0, 4);

    if (val.length >= 3) val = `${val.slice(0, 2)}/${val.slice(2)}`;

    setExpiry(val);

    if (val.length === 5) {
      const [MM, YY] = val.split("/").map(Number);

      if (MM < 1 || MM > 12) {
        setErrors((p) => ({ ...p, expiry: "Invalid month (01-12)" }));
        return;
      }

      const now = new Date();
      const expDate = new Date(2000 + YY, MM - 1);

      if (expDate < now) {
        setErrors((p) => ({ ...p, expiry: "Card expired" }));
      } else {
        setErrors((p) => ({ ...p, expiry: "" }));
      }
    } else {
      setErrors((p) => ({ ...p, expiry: "Format MM/YY" }));
    }
  };

  // FINAL SUBMIT
  const handlePay = () => {
    let err = {};
    let ok = true;

    if (method === "upi") {
      if (!/^[\w.-]+@[\w.-]+$/.test(upi)) {
        err.upi = "Enter valid UPI ID";
        ok = false;
      }
    }

    if (method === "card") {
      if (cardNo.length !== 12) {
        err.card = "12-digit card number required";
        ok = false;
      }

      if (errors.expiry || expiry.length !== 5) {
        err.expiry = errors.expiry || "Invalid expiry";
        ok = false;
      }

      if (cvv.length !== 3) {
        err.cvv = "3-digit CVV required";
        ok = false;
      }

      if (!/^[A-Za-z ]+$/.test(name.trim())) {
        err.name = "Letters only";
        ok = false;
      }

      if (!/^[A-Za-z ]+$/.test(nick.trim())) {
        err.nick = "Letters only";
        ok = false;
      }
    }

    setErrors(err);

    if (ok) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    }
  };

  return (
    <div className="payment-bg">
      <div className="payment-header">
        <h2>Sizzer Payment</h2>
        <p>Fast • Secure • Premium</p>
      </div>

      <div className="payment-layout">

        {/* LEFT SUMMARY */}
        <div className="summary-card">
          <h4 className="gold-text">Booking Summary</h4>

          {services.map((s, i) => (
            <div key={i} className="summary-item">
              <div>
                <p className="gold-text m-0 fw-bold">{s.name}</p>

                {/* SHOW SALON NAME */}
                {s.salon && (
                  <small className="light-text">Salon: {s.salon}</small>
                )}
                <br />

                {/* SHOW DURATION */}
                {s.duration && (
                  <small className="light-text">{s.duration} min</small>
                )}
                <br />

                {/* SHOW DATE + TIME */}
                <small className="light-text">{s.date} • {s.time}</small>
              </div>

              <span className="gold-text fw-bold">
                ₹{s.price.toString().replace("₹", "")}
              </span>
            </div>
          ))}

          <label className="gold-text fw-bold mt-3">Choose Amount</label>
          <div className="amount-row">
            <button className={`amount-btn ${payMode === "20" ? "active" : ""}`}
              onClick={() => setPayMode("20")}>20%</button>

            <button className={`amount-btn ${payMode === "50" ? "active" : ""}`}
              onClick={() => setPayMode("50")}>50%</button>

            <button className={`amount-btn ${payMode === "full" ? "active" : ""}`}
              onClick={() => setPayMode("full")}>Full</button>
          </div>

          <div className="price-row">
            <span className="light-text">Subtotal</span>
            <span className="light-text">₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="price-row">
            <span className="light-text">Taxes (5%)</span>
            <span className="light-text">₹{tax.toFixed(2)}</span>
          </div>

          <div className="price-row total">
            <span className="gold-text fw-bold">Total</span>
            <span className="gold-text fw-bold">₹{payable}</span>
          </div>
        </div>

        {/* RIGHT PAYMENT */}
        <div className="payment-card">
          <h4 className="gold-text mb-3">Payment Method</h4>

          {/* UPI OPTION */}
          <div className={`method-option ${method === "upi" ? "selected-method" : ""}`}
            onClick={() => setMethod("upi")}>
            <input type="radio" checked={method === "upi"} readOnly />
            <span><FaGooglePay size={28} className="gold-text me-2" />UPI Payment</span>
          </div>

          {method === "upi" && (
            <div className="input-block">
              <label className="gold-text">UPI ID</label>
              <input className="input" placeholder="yourname@upi"
                value={upi} onChange={(e) => setUpi(e.target.value)} />
              {errors.upi && <small className="err">{errors.upi}</small>}
            </div>
          )}

          {/* CARD OPTION */}
          <div className={`method-option mt-3 ${method === "card" ? "selected-method" : ""}`}
            onClick={() => setMethod("card")}>
            <input type="radio" checked={method === "card"} readOnly />
            <span>
              <FaCcVisa size={22} className="text-info me-1" />
              <FaCcMastercard size={22} className="text-danger me-2" />
              Card Payment
            </span>
          </div>

          {method === "card" && (
            <>
              <div className="input-block">
                <label className="gold-text">Card Number</label>
                <input
                  className="input"
                  placeholder="1234 5678 9101"
                  maxLength={12}
                  value={cardNo}
                  onChange={(e) => setCardNo(e.target.value.replace(/\D/g, ""))}
                />
                {errors.card && <small className="err">{errors.card}</small>}
              </div>

              <div className="dual">
                <div className="input-block">
                  <label className="gold-text">Expiry (MM/YY)</label>
                  <input
                    className="input"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={handleExpiry}
                  />
                  {errors.expiry && <small className="err">{errors.expiry}</small>}
                </div>

                <div className="input-block">
                  <label className="gold-text">CVV</label>
                  <input
                    className="input"
                    placeholder="123"
                    maxLength={3}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                  />
                  {errors.cvv && <small className="err">{errors.cvv}</small>}
                </div>
              </div>

              <div className="input-block">
                <label className="gold-text">Cardholder Name</label>
                <input
                  className="input"
                  placeholder="John Deo"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value.replace(/[^A-Za-z ]/g, ""))
                  }
                />
                {errors.name && <small className="err">{errors.name}</small>}
              </div>

              <div className="input-block">
                <label className="gold-text">Card Nickname</label>
                <input
                  className="input"
                  placeholder="Personal Card"
                  value={nick}
                  onChange={(e) =>
                    setNick(e.target.value.replace(/[^A-Za-z ]/g, ""))
                  }
                />
                {errors.nick && <small className="err">{errors.nick}</small>}
              </div>
            </>
          )}

          <button className="pay-btn mt-3" onClick={handlePay}>
            Pay ₹{payable}
          </button>
        </div>
      </div>

      {success && (
        <div className="success-popup">
          <div className="success-card">
            <h3 className="gold-text">🎉 Payment Successful!</h3>
            <p className="light-text">Thank you for choosing Sizzer.</p>
          </div>
        </div>
      )}
    </div>
  );
}
