import React, { useState, useEffect } from "react";
import { apiFetch } from "../config/api.js";

export default function SideBar({
  setMessages,
  setShowDeleteModal,
  theme,
  setTheme,
  onShowFiles,
}) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  const handleDownloadReport = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await apiFetch("/api/report", { method: "GET" });

      if (!response.ok) {
        let errorMessage = "Unknown error occurred";
        try {
          const errorData = await response.json();
          errorMessage = errorData?.detail || errorMessage;
        } catch (jsonErr) {
          console.warn("Could not parse JSON from error response", jsonErr);
        }
        setLoading(false);
        throw new Error(errorMessage);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "curriculum_review_report.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Download failed: " + err.message);
    } finally {
      setLoading(false);
    }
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
        className="theme-switcher"
        style={{ marginLeft: "10px", marginRight: "10px" }}
      >
        <label htmlFor="theme-select">Theme: </label>
        <select
          id="theme-select"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="night-blue">Night Blue</option>
          <option value="sepia">Sepia</option>
        </select>
      </div>

      <div
        className="report-download-button"
        style={{ marginLeft: "10px", marginRight: "10px" }}
      >
        <button
          onClick={handleDownloadReport}
          disabled={loading}
          style={{
            display: "block",
            width: "100%",
            marginBottom: "10px",
            padding: "10px",
            backgroundColor: loading ? "#93c5fd" : "#60a5fa",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Generating Report..." : "Download Report"}
        </button>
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
            className="show-files-btn"
            onClick={onShowFiles}
            style={{
              display: "block",
              width: "100%",
              marginBottom: "10px",
              padding: "10px",
              backgroundColor: "#facc15",
              color: "#000",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Show Files
          </button>

          <button
            className="clear-storage-btn"
            style={{ fontWeight: "bold" }}
            onClick={() => setShowDeleteModal(true)}
          >
            🗑 Delete Current Session
          </button>
        </div>
      </div>
    </div>
  );
}
