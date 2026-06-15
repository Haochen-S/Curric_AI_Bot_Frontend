import React, { useState, useRef, useEffect } from "react";

export default function OTPModal({ onVerify, onClose, onResend }) {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [error, setError] = useState("");
  const inputRefs = useRef([]);

  // Focus on the first input when modal opens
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

      // Move to next box if value entered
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
    if (enteredOtp.length < 6) {
      setError("Please enter all 6 digits.");
      return;
    }

    try {
      await onVerify(enteredOtp); //
    } catch (err) {
      setError(err.message || "Verification failed");
    }
  };

  const handleResend = async () => {
    try {
      setOtp(new Array(6).fill("")); // Reset all OTP inputs
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus(); // Focus back to first input
      }
      
      setError(""); // Clear any previous error
    } catch (err) {
      setError("Failed to resend OTP. Try again.");
    }
    await onResend(); // Call parent resend function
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
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "420px",
          textAlign: "center",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <h2 style={{
            fontSize: "26px",
            fontWeight: "700",
            color: "#1e293b",
            marginBottom: "10px",
          }}
        >
          OTP Authentication
        </h2>
        <p style={{
            fontSize: "15px",
            color: "#555",
            marginBottom: "20px",
          }}
        >
          Enter the 6-digit OTP sent to your email.
        </p>

        {/* OTP Inputs */}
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
                  height: "50px",
                  textAlign: "center",
                  fontSize: "18px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  outline: "none",
                }}
            />
          ))}
        </div>

        {/* Error Message */}
        {error && <p style={{ color: "red", marginBottom: "10px", fontSize: "14px" }}>{error}</p>}

        {/* Buttons */}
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
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "12px",
          }}
        >
          Login
        </button>

        {/* Resend Link */}
        <p style={{ fontSize: "14px", color: "#555", marginBottom: "12px" }}>
          Didn’t receive an OTP?{" "}
          <span
            onClick={handleResend}
            style={{
              color: "#2563eb",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Resend
          </span>
        </p>

        {/* Cancel Button */}
        <button
          onClick={onClose}
          style={{
            padding: "10px 20px",
            backgroundColor: "#ef4444", // red
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
