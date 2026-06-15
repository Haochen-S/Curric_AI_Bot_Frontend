import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import SafeMarkdown from "../components/SafeMarkdown";
import UserInput from "./UserInput";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRightToBracket,
  faCircleUser,
} from "@fortawesome/free-solid-svg-icons";

export default function ChatPage({
  messages,
  input,
  setInput,
  setMessages,
  onFileUpload,
  userRole,
  onLogout, // Function to handle logout
  isLoggedIn, // Add this
  isLoading,
  setIsLoading,
}) {
  const containerRef = useRef(null);
  const [hoverText, setHoverText] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="main">
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "10px 20px",
          borderBottom: "1px solid var(--border-color)",
          backgroundColor: "var(--topbar-bg)",
          color: "var(--topbar-text)",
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
          UNSW Curric AI Bot
        </div>

        {/* Right Section */}
        {!isLoggedIn ? (
          // Show Login Button when not logged in
          <button
            onClick={() => navigate("/login")}
            title="Login"
            style={{
              background: "transparent",
              border: "none",
              fontSize: "24px",
              cursor: "pointer",
              color: "var(--topbar-text)",
              fontWeight: "bold",
            }}
          >
            Login
            <FontAwesomeIcon
              icon={faRightToBracket}
              style={{ marginLeft: "6px" }}
            />
          </button>
        ) : (
          // Show User Icon when logged in
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              style={{
                background: "transparent",
                border: "none",
                fontSize: "28px",
                cursor: "pointer",
                color: "#333",
              }}
            >
              <FontAwesomeIcon icon={faCircleUser} />
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  right: "0",
                  background: "#fff",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  zIndex: 100,
                  width: "140px",
                }}
              >
                <div
                  onClick={() => {
                    setShowMenu(false);
                    onLogout();
                    window.location.reload();
                  }}
                  style={{
                    padding: "10px",
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                >
                  Logout
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="chat-container" ref={containerRef}>
        {messages.length === 0 ? (
          <div
            className="welcome-screen"
            style={{
              margin: "0 auto",
              fontWeight: "bold",
              fontSize: "15px",
              textAlign: "center",
              flex: 1,
            }}
          >
            <h1>Welcome to Curric AI Bot</h1>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isUser = msg.role === "user";

            return (
              <div
                key={idx}
                className={`message ${msg.role}-message`}
                style={{
                  display: "flex",
                  flexDirection: isUser ? "row-reverse" : "row",
                  alignItems: "flex-start",
                  gap: "8px",
                  margin: "10px 0",
                }}
              >
                {/* Avatar */}
                <div className="avatar">
                  {msg.role === "user" ? "🧑" : "🤖"}
                </div>

                {/* Message content */}
                <div
                  className="message-content"
                  style={{
                    fontStyle: msg.isLoading ? "italic" : "normal",
                    color: msg.isLoading ? "#999" : "#000",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {msg.isLoading ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      {msg.content.trim() === "" && <div className="spinner" />}
                      <span>{msg.content}</span>
                    </div>
                  ) : (
                    <SafeMarkdown content={msg.content} />
                  )}

                  {/* Show attached file names in the chatbox */}
                  {msg.files && msg.files.length > 0 && (
                    <div
                      style={{
                        marginTop: "4px",
                        fontSize: "12px",
                        color: msg.role === "user" ? "#333" : "#444",
                        backgroundColor: "#f3f4f6",
                        padding: "4px 6px",
                        borderRadius: "4px",
                      }}
                    >
                      📎 {msg.files.join(", ")}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <UserInput
        messages={messages}
        input={input}
        setInput={setInput}
        setMessages={setMessages}
        onFileUpload={onFileUpload}
        setIsLoading={setIsLoading}
      />
    </div>
  );
}
