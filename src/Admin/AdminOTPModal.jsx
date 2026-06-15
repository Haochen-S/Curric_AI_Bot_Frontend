import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../config/api.js";

export default function AdminOTPModal({ onClose }) {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [error, setError] = useState("");
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (value, index) => {
    if (/^\d$/.test(value) || value === "") {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = async () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length !== 6 || !/^\d+$/.test(enteredOtp)) {
      setError("Please enter a valid 6-digit code.");
      return;
    }

    try {
      const response = await apiFetch("/api/auth/verify-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: localStorage.getItem("admin_email"),
          code: enteredOtp,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || "Verification failed.");
        return;
      }

      if (!data.is_admin) {
        setError("You are not an admin.");
        return;
      }

      navigate("/admin");
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    }
  };

  const handleResendCode = async () => {
    const email = localStorage.getItem("admin_email");
    if (!email) {
      setError("Email not found. Please go back and login again.");
      return;
    }

    try {
      const response = await apiFetch("/api/auth/send-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || "Failed to resend verification code.");
        return;
      }

      if (!data.is_admin) {
        setError("This is not an admin account.");
        return;
      }

      setError("A new code has been sent.");
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2000,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          width: "400px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "10px" }}>OTP Authentication</h2>
        <p style={{ marginBottom: "20px", color: "#555" }}>
          Enter the 6-digit OTP sent to your email.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "15px",
          }}
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleVerify();
                } else {
                  handleKeyDown(e, index);
                }
              }}
              style={{
                width: "45px",
                height: "45px",
                textAlign: "center",
                fontSize: "18px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          ))}
        </div>

        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

        <button
          onClick={handleVerify}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#059669",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          Login
        </button>

        <p style={{ fontSize: "14px", color: "#555" }}>
          Didn’t receive an OTP?{" "}
          <span
            onClick={handleResendCode}
            style={{ color: "#2563eb", cursor: "pointer", fontWeight: "bold" }}
          >
            Resend
          </span>
        </p>

        <button
          onClick={onClose}
          style={{
            marginTop: "15px",
            padding: "8px 20px",
            backgroundColor: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
