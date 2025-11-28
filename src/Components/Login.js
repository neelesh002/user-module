import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};
    if (!form.email.trim()) tempErrors.email = "Email is required";
    if (!form.password.trim()) tempErrors.password = "Password is required";
    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      alert("✨ Login successful!");
      navigate("/profile");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Welcome Back ✨</h2>
        <p className="login-subtitle">Sign in to your account</p>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Email */}
          <div className="login-field">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className={`login-input ${errors.email ? "login-input-error" : ""}`}
            />
            {errors.email && <span className="login-error">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="login-field">
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className={`login-input ${errors.password ? "login-input-error" : ""}`}
              />
              <span
                className="login-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
            {errors.password && (
              <span className="login-error">{errors.password}</span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="login-links">
          <Link to="/forgot-password" className="login-link">
            Forgot Password?
          </Link>
          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="login-link">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
