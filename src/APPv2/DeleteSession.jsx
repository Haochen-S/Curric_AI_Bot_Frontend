import React from "react";
import "../style.css";
import { apiFetch } from "../config/api.js";

export default function DeleteSession({
  showDeleteModal,
  setShowDeleteModal,
  setMessages,
}) {
  const clearAll = async () => {
    try {
      await apiFetch("/api/logout", { method: "GET" });
      await apiFetch("/api/getUUID", { method: "GET" });
    } catch (err) {
      console.error("Failed to reset session:", err);
    }

    setMessages([]);
    setShowDeleteModal(false);
  };

  if (!showDeleteModal) return null;

  return (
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
          Delete Current Session
        </div>

        <div className="modal-content">
          Are you sure you want to clear all current chat history and settings?
          This action cannot be undone.
        </div>
        <div className="modal-actions">
          <button
            className="modal-btn modal-btn-cancel"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </button>
          <button className="modal-btn modal-btn-confirm" onClick={clearAll}>
            Delete Current Session
          </button>
        </div>
      </div>
    </div>
  );
}
