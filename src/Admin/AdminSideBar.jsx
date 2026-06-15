import React, { useState } from "react";
import "../style.css";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../config/api.js";

export default function AdminSideBar() {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogout = async () => {
    try {
      await apiFetch("/api/logout", { method: "GET" });
    } catch (err) {
      console.error("Logout request failed", err);
    }

    localStorage.removeItem("admin_user_id");
    localStorage.removeItem("admin_email");

    navigate("/adminlogin");
  };

  return (
    <div className="sidebar" style={{ display: "flex", padding: "0px" }}>
      <div
        className="logo"
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
          backgroundColor: "#ffe600",
          width: "100%",
          paddingTop: "10px",
          paddingBottom: "10px",
          textAlign: "center",
        }}
      >
        <img
          src="https://www.unsw.edu.au/content/dam/images/graphics/logos/unsw/unsw_0.png"
          alt="UNSW Logo"
          style={{
            display: "block",
            height: "50px",
            borderRadius: "4px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        />
      </div>

      <div
        className="new-chat"
        style={{ marginLeft: "10px", marginRight: "10px" }}
      >
        UNSW Curric AI Bot
      </div>

      <div
        className="sidebar-footer"
        style={{
          marginLeft: "10px",
          marginRight: "10px",
          marginBottom: "10px",
          border: "none",
        }}
      >
        <div className="sidebar-button">
          <button
            className="clear-storage-btn"
            style={{ fontWeight: "bold" }}
            onClick={() => setShowConfirm(true)}
          >
            Logout
          </button>
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay active">
          <div
            style={{
              background: "white",
              padding: "2rem",
              borderRadius: "12px",
              maxWidth: "480px",
              width: "90%",
              boxShadow: "0 12px 24px rgba(0, 0, 0, 0.2)",
              fontFamily: "sans-serif",
              color: "#333",
            }}
          >
            <div
              className="modal-title"
              style={{
                fontSize: "30px",
                fontWeight: "bold",
                marginBottom: "1rem",
                textAlign: "center",
              }}
            >
              Confirm Logout
            </div>

            <div
              className="modal-actions"
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <button
                className="modal-btn modal-btn-cancel"
                onClick={() => setShowConfirm(false)}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  background: "white",
                  color: "#333",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Cancel
              </button>

              <button
                className="modal-btn modal-btn-confirm"
                onClick={handleLogout}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "6px",
                  border: "none",
                  background: "#dc3545",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
