import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    gender: "Male",
    dob: "1998-05-12",
    age: "26",            // ✅ Added Age
    country: "India",     // ✅ Added Country
    address: "123, MG Road, New Delhi",
  });

  const [errors, setErrors] = useState({});
  const [editMode, setEditMode] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      if (/^[a-zA-Z\s]*$/.test(value) || value === "") {
        setUser({ ...user, [name]: value });
      }
    } else if (["phone", "age"].includes(name)) {
      if (/^\d*$/.test(value)) {
        setUser({ ...user, [name]: value });
      }
    } else {
      setUser({ ...user, [name]: value });
    }
  };

  const handleSave = () => {
    let tempErrors = {};

    if (!user.name.trim()) tempErrors.name = "Full name is required";
    if (!user.phone.trim()) tempErrors.phone = "Phone number is required";
    if (!user.address.trim()) tempErrors.address = "Address is required";
    if (!user.age || user.age < 1) tempErrors.age = "Valid age required";
    if (!user.country.trim()) tempErrors.country = "Country is required";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      alert("Profile Updated Successfully!");
      setEditMode(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-card">

        <h2 className="profile-title">My Profile</h2>

        {/* Row 1 */}
        <div className="row">
          <div className="field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              disabled={!editMode}
              value={user.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="field">
            <label>Email</label>
            <input type="email" disabled value={user.email} />
          </div>

          <div className="field">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              disabled={!editMode}
              value={user.phone}
              onChange={handleChange}
            />
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>
        </div>

        {/* Row 2 */}
        <div className="row">
          <div className="field">
            <label>Gender</label>
            <select
              name="gender"
              disabled={!editMode}
              value={user.gender}
              onChange={handleChange}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div className="field">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              disabled={!editMode}
              value={user.dob}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>Age</label>
            <input
              type="text"
              name="age"
              disabled={!editMode}
              value={user.age}
              onChange={handleChange}
            />
            {errors.age && <p className="error">{errors.age}</p>}
          </div>
        </div>

        {/* Row 3 (NEW Row for Country + Address) */}
        <div className="row">
          <div className="field">
            <label>Country</label>
            <input
              type="text"
              name="country"
              disabled={!editMode}
              value={user.country}
              onChange={handleChange}
            />
            {errors.country && <p className="error">{errors.country}</p>}
          </div>

          <div className="field address-field">
            <label>Address</label>
            <textarea
              name="address"
              disabled={!editMode}
              value={user.address}
              onChange={handleChange}
            />
            {errors.address && <p className="error">{errors.address}</p>}
          </div>
        </div>

        {/* Buttons */}
        <div className="bottom-buttons">
          {editMode ? (
            <>
              <button className="btn save-btn" onClick={handleSave}>
                Save
              </button>
              <button className="btn cancel-btn" onClick={() => setEditMode(false)}>
                Cancel
              </button>
            </>
          ) : (
            <button className="btn edit-btn" onClick={() => setEditMode(true)}>
              Edit Profile
            </button>
          )}

          <button className="btn logout-btn" onClick={() => navigate("/login")}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
