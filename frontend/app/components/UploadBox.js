"use client";
import { useState } from "react";

export default function UploadBox({ onUpload }) {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("No file selected");

    setUploading(true);
    setProgress(0);

    let prog = 0;
    const interval = setInterval(() => {
      prog += 20;
      setProgress(prog);
      if (prog >= 100) {
        clearInterval(interval);
        onUpload?.(file);
        setUploading(false);
        setFile(null);
        setTimeout(() => setProgress(0), 800);
        alert("File uploaded successfully!");
      }
    }, 500);
  };

  return (
    <div style={{
      border: "2px dashed rgba(255,255,255,0.5)",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
      marginBottom: "20px",
      transition: "0.3s"
    }}>
      <div style={{ fontSize: "15px", marginBottom: "12px", color: "rgba(255,255,255,0.8)" }}>
        Drag-drop feel ke liye yahan se file choose karo aur dashboard me instantly add karo.
      </div>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0] || null)}
        style={{ marginBottom: "12px", color: "white" }}
      />
      {file && (
        <p style={{ marginBottom: "12px", color: "rgba(255,255,255,0.8)" }}>
          Selected: {file.name}
        </p>
      )}
      <button style={{
        background: "linear-gradient(90deg, #f59e0b, #ef4444)",
        color: "white",
        padding: "10px 20px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer",
        transition: "0.3s",
        opacity: uploading ? 0.7 : 1
      }}
        onMouseOver={(e) => e.target.style.opacity = "0.8"}
        onMouseOut={(e) => e.target.style.opacity = "1"}
        onClick={handleUpload}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>
      {progress > 0 && <p style={{ marginTop: "10px" }}>Progress: {progress}%</p>}
    </div>
  );
}
