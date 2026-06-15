import React, { useState, useRef, useEffect } from "react";
import AdminOTPModal from "./AdminOTPModal.jsx";
import UNSW from "./UNSW.png";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../config/api.js";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [showOTPModal, setShowOTPModal] = useState(false);
  const emailInputRef = useRef(null);

  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  const navigate = useNavigate();

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const res = await apiFetch("/admin/check_access", { method: "GET" });
        if (!res.ok) return;

        const data = await res.json();
        if (data.success) {
          navigate("/admin");
        }
      } catch (err) {
        console.error("Silent access check failed:", err);
      }
    };

    checkAccess();
  }, [navigate]);

  const handleLoginClick = async () => {
    if (!email.trim()) {
      setError("Please enter your email.");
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
        setError(data.detail || "Failed to send verification code.");
        return;
      }

      if (!data.is_admin) {
        setError("This is not an admin account.");
        return;
      }
      localStorage.setItem("admin_email", email);

      setError("");
      setShowOTPModal(true);
    } catch (err) {
      setError("Network error. Please try again.");
      console.error(err);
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
          }}
        >
          <img
            src={UNSW}
            alt="Curric Logo"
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
              fontSize: "30px",
              marginBottom: "5px",
              color: "#1e293b",
            }}
          >
            UNSW Curric AI
          </h2>

          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 500,
              fontSize: "25px",
              color: "#333",
              marginBottom: "30px",
            }}
          >
            Admin Login
          </h2>

          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="adminEmail"
              placeholder="name@example.com"
              ref={emailInputRef}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLoginClick()}
            />
            <label htmlFor="adminEmail">Email address</label>
          </div>

          {error && (
            <div className="text-danger mb-3" style={{ fontSize: "14px" }}>
              {error}
            </div>
          )}

          <button
            type="button"
            className="btn btn-success w-100 py-2"
            onClick={handleLoginClick}
            style={{ fontWeight: "bold", fontSize: "16px" }}
          >
            Login
          </button>
        </div>
      )}

      {showOTPModal && (
        <AdminOTPModal onClose={() => setShowOTPModal(false)} />
      )}
    </div>
  );
}
