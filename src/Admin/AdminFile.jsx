import React, { useState, useEffect } from "react";
import { validateSelectedFiles } from "../utils/security";
import { apiFetch } from "../config/api.js";
import "../style.css";

export default function AdminFile() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleUpload = async () => {
    if (!selectedFiles.length) return;

    const fileValidation = validateSelectedFiles(selectedFiles);
    if (!fileValidation.valid) {
      setError(fileValidation.message);
      return;
    }

    for (const file of selectedFiles) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await apiFetch("/admin/upload_standard", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          console.error(`Upload failed for ${file.name}`);
        }
      } catch (err) {
        console.error(`Upload error for ${file.name}:`, err);
      }
    }

    setSelectedFiles([]);
    document.getElementById("file-input").value = "";
    await fetchFileList();
  };

  const handleDeleteFile = async (fileId) => {
    try {
      const res = await apiFetch(`/admin/standards/delete/${fileId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      await fetchFileList();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete file.");
    }
  };

  const fetchFileList = async () => {
    try {
      const res = await apiFetch("/admin/standards/list", { method: "GET" });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Failed to fetch files");
      }

      setUploadedFiles(data.files || []);
      setError("");
    } catch (err) {
      console.error("Error fetching file list:", err);
      setError("Failed to load files.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFileList();
  }, []);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const fileValidation = validateSelectedFiles(files);
    if (!fileValidation.valid) {
      setError(fileValidation.message);
      setSelectedFiles([]);
      e.target.value = "";
      return;
    }

    setError("");
    setSelectedFiles(files);
  };

  return (
    <div className="chat-container">
      <h2 className="text-lg font-semibold mb-4">Uploaded Standard Files</h2>

      <div className="mb-6 flex items-center space-x-4">
        <input
          id="file-input"
          type="file"
          accept=".pdf,.doc,.docx"
          multiple
          onChange={handleFileChange}
          className="border px-3 py-1 rounded"
        />
        <button
          onClick={handleUpload}
          className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
        >
          Upload
        </button>
      </div>

      {loading ? (
        <p>Loading files...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : uploadedFiles.length === 0 ? (
        <p className="text-gray-500">No files uploaded.</p>
      ) : (
        <ul className="space-y-2">
          {uploadedFiles.map((file) => (
            <li
              key={file.id}
              className="flex justify-between items-center bg-gray-100 p-2 rounded"
            >
              <span>{file.filename}</span>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">
                  {Math.round(file.file_size / 1024)} KB
                </span>
                <button
                  onClick={() => handleDeleteFile(file.id)}
                  className="text-red-500 hover:text-red-700 font-semibold text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
