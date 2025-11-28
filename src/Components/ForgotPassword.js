import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!email.match(/^\S+@\S+\.\S+$/)) {
      setError("Enter a valid email address");
      return;
    }

    setMessage(`✅ Password reset link sent to ${email}`);
    setEmail("");

    // Optional: redirect to login after few seconds
    setTimeout(() => navigate("/login"), 3000);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Forgot Password 🔒</h2>
        <p className="subtitle">Enter your registered email to reset password</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={error ? "input-error" : ""}
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-primary">
            Send Reset Link
          </button>
        </form>

        {message && <p className="success-msg">{message}</p>}

        <div className="auth-links">
          <p>
            Remembered your password?{" "}
            <Link to="/login" className="link">
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
