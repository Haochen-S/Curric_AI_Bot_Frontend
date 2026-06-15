import React, { useState, useEffect } from "react";
import "./style.css";
import ChatPage from "./APPv2/ChatPage";
import SideBar from "./APPv2/SideBar";
import DeleteSession from "./APPv2/DeleteSession";
import { apiFetch } from "./config/api.js";

export default function ChatApp() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [theme, setTheme] = useState("light");

  const [showFilesModal, setShowFilesModal] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoggedIn(false);
    setUserEmail("");
    localStorage.removeItem("user_id");

    try {
      await apiFetch("/api/logout", { method: "GET" });
    } catch (err) {
      console.error("Logout API failed:", err);
    }
  };

  const fetchUUID = async () => {
    try {
      const res = await apiFetch("/api/getUUID", { method: "GET" });
      return await res.json();
    } catch (err) {
      console.error("Unable to get UUID:", err);
      return null;
    }
  };

  const fetchChatHistory = async () => {
    try {
      const res = await apiFetch("/api/chat/history", { method: "GET" });
      const data = await res.json();
      if (Array.isArray(data.history)) {
        setMessages(data.history);
      }
    } catch (err) {
      console.error("Failed to fetch chat history:", err);
    }
  };

  const fetchUploadedFiles = async () => {
    try {
      const res = await apiFetch("/api/files?page=1&page_size=10", {
        method: "GET",
      });
      if (!res.ok) throw new Error("Failed to fetch files");
      const data = await res.json();

      setUploadedFiles(data.files || []);
      setShowFilesModal(true);
    } catch (err) {
      console.error("Error fetching files:", err);
    }
  };

  const handleDeleteFile = async (fileId) => {
    try {
      const res = await apiFetch(`/api/files/${fileId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete file");

      setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId));
    } catch (err) {
      console.error("Error deleting file:", err);
    }
  };

  useEffect(() => {
    const initializeSession = async () => {
      try {
        const res = await apiFetch("/api/auth/status", { method: "GET" });
        const data = await res.json();

        if (data.logged_in) {
          setIsLoggedIn(true);
          setUserEmail(data.email);
          await fetchChatHistory();
          return;
        }

        localStorage.removeItem("user_id");
      } catch (err) {
        console.error("Failed to check login status:", err);
      }

      await fetchUUID();
      await fetchChatHistory();
    };

    initializeSession();
  }, []);

  return (
    <div className="app-container">
      <SideBar
        setMessages={setMessages}
        setShowDeleteModal={setShowDeleteModal}
        theme={theme}
        setTheme={setTheme}
        onShowFiles={fetchUploadedFiles}
      />

      <ChatPage
        messages={messages}
        input={input}
        setInput={setInput}
        setMessages={setMessages}
        onFileUpload={(files) =>
          setUploadedFiles((prev) => [...prev, ...files])
        }
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
      />

      {showFilesModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center z-50"
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        >
          <div className="bg-white p-6 rounded-lg w-96 max-h-[80vh] shadow-lg relative">
            <h2 className="text-lg font-semibold mb-3">Uploaded Files</h2>

            {uploadedFiles.length === 0 ? (
              <p className="text-gray-500">No files uploaded.</p>
            ) : (
              <ul
                className="space-y-2"
                style={{ paddingLeft: 0, listStyleType: "none" }}
              >
                {uploadedFiles.map((file, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-gray-100 p-2 rounded"
                  >
                    <span className="truncate max-w-[300px]">
                      {file.filename}
                    </span>
                    <button
                      className="text-red-500 hover:text-red-700"
                      onClick={() => handleDeleteFile(file.id)}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl"
              onClick={() => setShowFilesModal(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <DeleteSession
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
        setMessages={setMessages}
      />
    </div>
  );
}
