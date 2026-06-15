import React, { useState } from "react";
import { apiFetch } from "../config/api.js";
import {
  MAX_MESSAGE_LENGTH,
  sanitizeErrorDetail,
  validateSelectedFiles,
} from "../utils/security";

export default function UserInput({
  messages,
  input,
  setInput,
  setMessages,
  onFileUpload,
  setIsLoading,
}) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [clientError, setClientError] = useState("");

  const handleSend = async () => {
    if (!input.trim() && selectedFiles.length === 0) return;

    const fileValidation = validateSelectedFiles(selectedFiles);
    if (!fileValidation.valid) {
      setClientError(fileValidation.message);
      return;
    }

    if (input.trim().length > MAX_MESSAGE_LENGTH) {
      setClientError(`Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`);
      return;
    }

    setClientError("");

    let inputToSend = input.trim();
    if (inputToSend.length === 0 && selectedFiles.length > 0) {
      inputToSend = "file upload";
    }

    const newUserMsg = {
      role: "user",
      content: inputToSend,
      files: selectedFiles.map((f) => f.name),
    };
    setMessages((prev) => [...prev, newUserMsg]);

    const formData = new FormData();
    formData.append("text", inputToSend);
    if (selectedFiles.length > 0) {
      // Add actual files if available
      selectedFiles.forEach((file) => {
        formData.append("files", file);
      });
    } else {
      // Add a dummy file to satisfy API requirement
      const emptyBlob = new Blob([], { type: "application/octet-stream" });
      formData.append("files", emptyBlob, "empty.txt");
    }
    // clean UI input
    setInput("");
    setSelectedFiles([]);

    try {
      setIsLoading(true);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "", isLoading: true },
      ]);
      const res = await apiFetch("/api/chat/message", {
        method: "POST",
        body: formData,
      });
      let assistantReply = "⚠️ No reply received";
      if (res.ok) {
        const data = await res.json();
        assistantReply = data.reply || assistantReply;
      } else {
        try {
          const errorData = await res.json();
          assistantReply = `⚠️ ${sanitizeErrorDetail(errorData.detail)}`;
        } catch (jsonErr) {
          console.warn("Could not parse error JSON:", jsonErr);
          assistantReply = "⚠️ Server error occurred.";
        }
      }

      let index = 0;

      const intervalId = setInterval(() => {
        index += 2;

        setMessages((prev) => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;
          const lastMsg = updated[lastIndex];

          if (lastMsg.role === "assistant" && lastMsg.isLoading) {
            updated[lastIndex] = {
              ...lastMsg,
              content: assistantReply.slice(0, index) + "▍",
            };
          }
          return updated;
        });

        if (index >= assistantReply.length) {
          clearInterval(intervalId);
          setMessages((prev) => {
            const updated = [...prev];
            const lastIndex = updated.length - 1;
            updated[lastIndex] = {
              role: "assistant",
              content: assistantReply,
            };
            return updated;
          });
          setIsLoading(false);
        }
      }, 20);
    } catch (err) {
      setIsLoading(false);
      console.error("❌ Failed to send message:", err);
      setMessages((prev) => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;

        if (
          updated[lastIndex]?.role === "assistant" &&
          updated[lastIndex]?.isLoading
        ) {
          updated[lastIndex] = {
            role: "assistant",
            content: "❌ Server error occurred.",
          };
        } else {
          updated.push({
            role: "assistant",
            content: "❌ Server error occurred.",
          });
        }

        return updated;
      });
    }
  };

  // Upload files to /api/upload
  const uploadFiles = async () => {
    if (selectedFiles.length === 0) return; // No files to upload
  };

  // Combined action for Send button
  const handleSendClick = async () => {
    await uploadFiles();
    await handleSend();
  };
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const fileValidation = validateSelectedFiles(files);
    if (!fileValidation.valid) {
      setClientError(fileValidation.message);
      setSelectedFiles([]);
      e.target.value = "";
      return;
    }

    setClientError("");
    setSelectedFiles(files);
    if (onFileUpload) onFileUpload(files);

    e.target.value = "";
  };

  return (
    <div style={{ padding: "10px" }}>
      {clientError && (
        <div style={{ color: "#dc2626", fontSize: "13px", marginBottom: "6px" }}>
          {clientError}
        </div>
      )}
      {/* File names appear above input bar */}
      {selectedFiles.length > 0 && (
        <div style={{ fontSize: "13px", color: "#666", marginBottom: "6px" }}>
          Files: {selectedFiles.map((f) => f.name).join(", ")}
        </div>
      )}

      <div
        className="input-container"
        style={{ display: "flex", alignItems: "center", gap: "10px" }}
      >
        {/* File upload button */}
        <label
          className="file-upload-label"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "40px",
            height: "40px",
            backgroundColor: "transparent",
            borderRadius: "6px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          📂
          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </label>

        {/* Text Input Area */}
        <textarea
          rows="1"
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, MAX_MESSAGE_LENGTH))}
          maxLength={MAX_MESSAGE_LENGTH}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();

              handleSendClick();
              // handleSend();
            }
          }}
          placeholder="Type a message..."
        />

        {/* Send Button */}
        <button
          onClick={handleSendClick}
          disabled={!input.trim() && selectedFiles.length === 0}
          style={{
            width: "40px",
            height: "40px",
            background: "#3b82f6",
            color: "#fff",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}
