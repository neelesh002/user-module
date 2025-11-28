import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(stored);
  }, []);

  const handleRemove = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // FIX: Supports both "₹400" and 400
  const getPriceValue = (price) => {
    if (typeof price === "number") return price;
    if (typeof price === "string") {
      return Number(price.replace("₹", "").trim()) || 0;
    }
    return 0;
  };

  // Correct total price
  const totalPrice = cartItems.reduce((sum, item) => {
    return sum + getPriceValue(item.price);
  }, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const missing = cartItems.find((i) => !i.date || !i.time);

    if (missing) {
      alert("Please select date & time for all services before checkout.");
      return;
    }

    navigate("/payment", {
      state: {
        services: cartItems.map((item) => ({
          name: item.name,
          price: item.price,
          priceValue: getPriceValue(item.price),
          salon: item.salon,
          duration: item.duration,
          date: item.date,
          time: item.time,
          image: item.image,
          desc: item.desc,
        })),
        total: totalPrice,
        itemCount: cartItems.length,
      },
    });
  };

  return (
    <div className="cart-page">
      <h1>Your Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-grid">
          {cartItems.map((item, index) => (
            <div className="cart-card" key={index}>
              <div className="cart-img-wrapper">
                <img src={item.image} alt={item.name} className="cart-img" />
              </div>

              <div className="cart-content">
                <h2 className="cart-name">{item.name}</h2>

                {item.salon && (
                  <p className="cart-salon">
                    <strong>Salon:</strong> {item.salon}
                  </p>
                )}

                {item.duration && (
                  <p className="cart-duration">
                    <strong>Duration:</strong> {item.duration} min
                  </p>
                )}

                <p className="cart-time">
                  <strong>Date/Time:</strong>{" "}
                  {item.date ? item.date : "Not selected"} •{" "}
                  {item.time ? item.time : "Not selected"}
                </p>

                {item.desc && <p className="cart-desc">{item.desc}</p>}

                <p className="cart-price">
                  {typeof item.price === "number" ? `₹${item.price}` : item.price}
                </p>

                <button onClick={() => handleRemove(index)} className="remove-btn">
                  Remove ❌
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="cart-summary">
          <div className="summary-details">
            <p className="items-count">Total Items: {cartItems.length}</p>
            <h3 className="total-amount">Total: ₹{totalPrice}</h3>
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout 💳
          </button>
        </div>
      )}
    </div>
  );
}
