// FileManager.jsx
import React from 'react';

export default function FileManager({ files, onDelete }) {
  if (files.length === 0) return null;

  return (
    <div className="p-4 bg-gray-100 border rounded shadow-md my-4">
      <h2 className="text-lg font-semibold mb-2">Uploaded Files</h2>
      <ul className="space-y-2">
        {files.map((file, index) => (
          <li key={index} className="flex justify-between items-center bg-white p-2 rounded border">
            <span>{file.name}</span>
            <button
              onClick={() => onDelete(index)}
              className="text-red-600 hover:underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
