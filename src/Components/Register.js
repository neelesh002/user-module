import React, { useState } from "react";
import "./Register.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
 
export default function Register() {
  const navigate = useNavigate();
 
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    country: "",
    gender: "",
    age: "",
    dob: "",
    password: "",
    confirmPassword: "",
  });
 
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const validate = () => {
    const err = {};
 
    if (!form.name.trim()) err.name = "Name is required";
 
    if (!form.email) err.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Invalid email format";
 
    if (!form.phone) err.phone = "Phone is required";
    else if (!/^[0-9]{10}$/.test(form.phone))
      err.phone = "Phone must be 10 digits";
 
    if (!form.city) err.city = "City is required";
    if (!form.country) err.country = "Country is required";
 
    if (!form.gender) err.gender = "Gender is required";
 
    if (!form.age) {
  err.age = "Age is required";
} else if (form.age < 18) {
  err.age = "You must be at least 18 years old";
} else if (form.age > 120) {
  err.age = "Enter a valid age";
}
 
    if (!form.dob) err.dob = "Date of birth is required";
 
    if (!form.password) err.password = "Password is required";
    else if (form.password.length < 6)
      err.password = "Min 6 characters required";
 
    if (!form.confirmPassword)
      err.confirmPassword = "Confirm your password";
    else if (form.password !== form.confirmPassword)
      err.confirmPassword = "Passwords do not match";
 
    setErrors(err);
    return Object.keys(err).length === 0;
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Registration Successful!");
    }
  };
 
  return (
    <div className="register-page">
      <form className="register-card" onSubmit={handleSubmit}>
        <h2>Registration Form</h2>
 
        <div className="row">
          {/* Name */}
          <div className="field">
            <label>Name</label>
            <div className="input-box">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && <p className="error">{errors.name}</p>}
          </div>
 
          {/* Email */}
          <div className="field">
            <label>Email</label>
            <div className="input-box">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
 
          {/* Phone */}
          <div className="field">
            <label>Phone Number</label>
            <div className="input-box">
              <input
                type="number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>
 
          {/* City */}
          <div className="field">
            <label>City</label>
            <div className="input-box">
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
              />
            </div>
            {errors.city && <p className="error">{errors.city}</p>}
          </div>
 
          {/* Country */}
          <div className="field">
            <label>Country</label>
            <div className="input-box">
              <input
                type="text"
                name="country"
                value={form.country}
                onChange={handleChange}
              />
            </div>
            {errors.country && <p className="error">{errors.country}</p>}
          </div>
 
          {/* Gender */}
          <div className="field">
            <label>Gender</label>
            <div className="input-box">
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {errors.gender && <p className="error">{errors.gender}</p>}
          </div>
 
          {/* Age */}
          <div className="field">
            <label>Age</label>
            <div className="input-box">
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
              />
            </div>
            {errors.age && <p className="error">{errors.age}</p>}
          </div>
 
          {/* DOB */}
          <div className="field">
            <label>Date of Birth</label>
            <div className="input-box">
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
              />
            </div>
            {errors.dob && <p className="error">{errors.dob}</p>}
          </div>
 
          {/* Password */}
          <div className="field">
            <label>Password</label>
            <div className="input-box">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
              />
              <span
                className="eye"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.password && <p className="error">{errors.password}</p>}
          </div>
 
          {/* Confirm Password */}
          <div className="field">
            <label>Confirm Password</label>
            <div className="input-box">
              <input
                type={showConfirmPass ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
              />
              <span
                className="eye"
                onClick={() =>
                  setShowConfirmPass(!showConfirmPass)
                }
              >
                {showConfirmPass ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.confirmPassword && (
              <p className="error">{errors.confirmPassword}</p>
            )}
          </div>
        </div>
 
        <button className="btn">Register</button>
 
        {/* ✅ Clickable Login redirect */}
        <p className="login">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{ cursor: "pointer",  fontWeight: "600" }}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
 
 