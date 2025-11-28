import React from "react";
import "./TermsAndConditions.css";

export default function TermsAndConditions() {
  return (
    <div className="terms-page">
      {/* ✅ Breadcrumb Section */}
      <div className="breadcrumb-section">
        <div className="overlay">
          <h1 className="breadcrumb-title">Terms & Conditions</h1>
          <p className="breadcrumb-subtitle">Know your rights and our policies</p>
        </div>
      </div>

      {/* ✅ Main Content */}
      <div className="container terms-content ">
        <h2 className="section-title">1. General Information</h2>
        <p>
          Welcome to our salon booking platform. By accessing or using our services, 
          you agree to comply with the terms and conditions mentioned below. 
          Please read them carefully before booking any service.
        </p>

        <h2 className="section-title">2. Booking Policy</h2>
        <p>
          All bookings made through our platform are subject to availability. 
          You may reschedule or cancel appointments as per our salon’s policy. 
          Appointments can be rescheduled subject to the salon owner's approval.
          If you choose to cancel an appointment, 20% of the total service amount
           will be retained as a cancellation fee.Please request rescheduling at least [12] hours/days in advance to ensure availability.
        </p>

        <h2 className="section-title">3. Payment Policy</h2>
        <p>
          "Your appointment is confirmed. Please note: Payments can be made online via UPI or credit/debit card only (cash not accepted online). You may pay 20%, 50%, or the full amount in advance. The remaining balance can be paid after your service is completed. Any discounts applied during booking will be verified at the salon. Thank you for choosing us!"
        </p>

        <h2 className="section-title">4. Refund Policy</h2>
        <p>
         "Refunds will be issued only for valid cancellations or if there is a service-related issue. For any refund requests or queries, please contact our support team. Thank you for your understanding.".
        </p>

        <h2 className="section-title">5. Privacy & Data Security</h2>
        <p>
          Your personal details such as name, phone number, and booking history 
          are securely stored and will not be shared without your consent.
        </p>

        <h2 className="section-title">6. Contact Us</h2>
        <p>
          For any concerns or clarifications, feel free to contact our support team 
          at <strong>support@Sizzer.com</strong> or call <strong>+91 98765 43210</strong>.
        </p>
      </div>
    </div>
  );
}
