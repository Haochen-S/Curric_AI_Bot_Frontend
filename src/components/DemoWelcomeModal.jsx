import React, { useState } from "react";

const FRONTEND_REPO_URL =
  "https://github.com/Haochen-S/Curric_AI_Bot_Frontend";

export default function DemoWelcomeModal() {
  const [open, setOpen] = useState(true);

  const close = () => setOpen(false);

  if (!open) return null;

  return (
    <div
      className="modal-overlay active"
      style={{ zIndex: 10000 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-welcome-title"
    >
      <div
        style={{
          position: "relative",
          background: "#fff",
          color: "#1e293b",
          padding: "1.75rem 2rem",
          borderRadius: "12px",
          width: "min(640px, 92vw)",
          maxHeight: "85vh",
          overflowY: "auto",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.25)",
          fontFamily: "'Poppins', sans-serif",
          lineHeight: 1.6,
        }}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "0.75rem",
            right: "0.75rem",
            width: "2rem",
            height: "2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: "none",
            borderRadius: "6px",
            color: "#64748b",
            fontSize: "1.25rem",
            lineHeight: 1,
            cursor: "pointer",
          }}
        >
          ✕
        </button>
        <p
          style={{
            margin: "0 0 0.5rem",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "#059669",
          }}
        >
          Portfolio Demo
        </p>

        <h2
          id="demo-welcome-title"
          style={{
            margin: "0 0 0.75rem",
            fontFamily: "'Merriweather', serif",
            fontSize: "1.5rem",
            fontWeight: 700,
          }}
        >
          UNSW Curric AI Bot — Frontend Showcase
        </h2>

        <p style={{ margin: "0 0 1rem", fontSize: "15px", color: "#475569" }}>
          This deployment is a{" "}
          <strong>public frontend demo</strong> of our COMP9900 capstone project.
          It shows the UI and client-side architecture only. The backend API,
          database, and LLM pipeline are hosted separately and are{" "}
          <strong>not connected on this site</strong>.
        </p>

        <div
          style={{
            background: "#fef3c7",
            border: "1px solid #fcd34d",
            borderRadius: "8px",
            padding: "0.75rem 1rem",
            marginBottom: "1.25rem",
            fontSize: "14px",
            color: "#92400e",
          }}
        >
          <strong>Backend not running here.</strong> Chat, login, file upload,
          report download, and admin actions will fail until a FastAPI backend
          is available. You can still navigate the interface and review the
          source code on GitHub.
        </div>

        <Section title="Tech stack (frontend)">
          <ul style={listStyle}>
            <li>
              <strong>Languages:</strong> JavaScript (ES modules), HTML, CSS
            </li>
            <li>
              <strong>Framework:</strong> React 18 + React Router
            </li>
            <li>
              <strong>Build:</strong> Vite 5
            </li>
            <li>
              <strong>Styling:</strong> Tailwind CSS 4 + custom CSS themes
            </li>
            <li>
              <strong>Production:</strong> Docker + Nginx (reverse proxy for
              /api and /admin)
            </li>
          </ul>
        </Section>

        <Section title="Features (full stack — requires backend)">
          <ul style={listStyle}>
            <li>AI-assisted curriculum review chat with file upload (PDF/DOC/DOCX)</li>
            <li>Downloadable curriculum review PDF report</li>
            <li>OTP email login for UNSW students</li>
            <li>Admin dashboard to upload and manage curriculum standard documents</li>
            <li>Light / dark / custom themes and session reset</li>
          </ul>
        </Section>

        <Section title="Pages to explore">
          <ul style={listStyle}>
            <li>
              <strong>/</strong> — Main chat UI
            </li>
            <li>
              <strong>/login</strong> — Student OTP login
            </li>
            <li>
              <strong>/adminlogin</strong> — Admin OTP login
            </li>
            <li>
              <strong>/admin</strong> — Admin file management (auth enforced by backend)
            </li>
          </ul>
        </Section>

        <Section title="Source code">
          <p style={{ margin: 0, fontSize: "14px" }}>
            Public frontend repository:{" "}
            <a
              href={FRONTEND_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", wordBreak: "break-all" }}
            >
              {FRONTEND_REPO_URL}
            </a>
          </p>
        </Section>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "1.5rem",
          }}
        >
          <button
            type="button"
            onClick={close}
            style={{
              padding: "0.65rem 1.5rem",
              backgroundColor: "#059669",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            Continue to demo
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: "1.1rem" }}>
      <h3
        style={{
          margin: "0 0 0.4rem",
          fontSize: "14px",
          fontWeight: 700,
          color: "#0f172a",
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

const listStyle = {
  margin: 0,
  paddingLeft: "1.25rem",
  fontSize: "14px",
  color: "#334155",
};
