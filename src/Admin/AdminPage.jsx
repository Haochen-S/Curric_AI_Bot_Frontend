import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";
import AdminFile from "./AdminFile";

export default function AdminPage() {
  const containerRef = useRef(null);
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "10px 20px",
          borderBottom: "1px solid #ddd",
          backgroundColor: "#fff",
          position: "relative",
        }}
      >
        <div
          className="welcome-screen"
          style={{
            margin: "0 auto",
            fontWeight: "bold",
            fontSize: "18px",
            textAlign: "center",
            flex: 1,
          }}
        >
          Admin Dashboard
        </div>
        <button
          onClick={() => setShowMenu(!showMenu)}
          style={{
            background: "transparent",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
          }}
        >
          ☰
        </button>

        {showMenu && (
          <div
            style={{
              position: "absolute",
              top: "50px",
              right: "20px",
              background: "#fff",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              zIndex: 100,
              width: "160px",
            }}
          ></div>
        )}
      </div>

      <AdminFile />
    </div>
  );
}
