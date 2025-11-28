import React, { useState } from "react";
import "./Settings.css";

export default function Settings() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handlePasswordChange = (e) => {
    e.preventDefault();

    // Validation checks
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all fields");
      setMessage("");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters long");
      setMessage("");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      setMessage("");
      return;
    }

    // Simulate password update
    setError("");
    setMessage("✅ Password updated successfully!");

    // Clear input fields
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="settings-page">
      <div className="settings-card">
        <h2>Change Password</h2>
        <form className="settings-form" onSubmit={handlePasswordChange}>
          <div className="form-group">
            <label>Current Password</label>
            <input
              type="password"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Confirm New Password</label>
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="settings-btn">
            Update Password
          </button>
        </form>

        {error && <p className="error-msg">{error}</p>}
        {message && <p className="success-msg">{message}</p>}
      </div>
    </div>
  );
}
