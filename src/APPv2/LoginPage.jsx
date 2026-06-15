import React, { useState, useEffect, useRef } from "react";
import OTPModal from "./OTPModal";
import { useNavigate } from "react-router-dom";
import UNSW from "../Admin/UNSW.png";
import { apiFetch } from "../config/api.js";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [showOTPModal, setShowOTPModal] = useState(false);
  const emailInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  const handleLoginClick = async () => {
    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await apiFetch("/api/auth/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.detail || "Failed to send verification code.");
        return;
      }

      setShowOTPModal(true);
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerify = async (otpCode) => {
    try {
      const res = await apiFetch("/api/auth/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otpCode }),
      });

      if (!res.ok) throw new Error("Invalid OTP");
      const data = await res.json();

      localStorage.setItem("user_id", data.user_id);
      setShowOTPModal(false);
      onLogin(email);
      navigate("/");
    } catch (err) {
      throw new Error("Invalid verification code.");
    }
  };

  const handleResendOTP = async () => {
    try {
      await apiFetch("/api/auth/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch (err) {
      throw new Error("Failed to resend OTP");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f4f4",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
        padding: "30px",
      }}
    >
      {!showOTPModal && (
        <div
          style={{
            backgroundColor: "#fff",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 0 20px rgba(0,0,0,0.1)",
            width: "100%",
            maxWidth: "420px",
            textAlign: "center",
            position: "relative",
          }}
        >
          <button
            onClick={() => navigate("/")}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "transparent",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ✕
          </button>

          <img
            src={UNSW}
            alt="UNSW Logo"
            style={{
              width: "100%",
              maxWidth: "200px",
              marginBottom: "20px",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          />

          <h2
            style={{
              fontFamily: "'Merriweather', serif",
              fontWeight: 700,
              fontSize: "28px",
              marginBottom: "5px",
              color: "#1e293b",
            }}
          >
            Login to Curric AI Bot
          </h2>

          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="studentEmail"
              placeholder="name@ad.unsw.edu.au"
              ref={emailInputRef}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLoginClick()}
            />
            <label htmlFor="studentEmail">Email address</label>
          </div>

          {error && (
            <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
          )}
          <button
            type="button"
            className="btn btn-primary w-100 py-2"
            onClick={handleLoginClick}
            style={{ fontWeight: "bold", fontSize: "16px" }}
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </div>
      )}

      {showOTPModal && (
        <OTPModal
          email={email}
          onVerify={handleOTPVerify}
          onResend={handleResendOTP}
          onClose={() => setShowOTPModal(false)}
        />
      )}
    </div>
  );
}
