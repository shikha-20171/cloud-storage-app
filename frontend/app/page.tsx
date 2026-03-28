"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #2563eb, #9333ea)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(255,255,255,0.15)",
          borderRadius: "20px",
          padding: "50px",
          width: "400px",
          textAlign: "center",
          color: "white",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          transition: "transform 0.3s ease, opacity 0.3s ease",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            marginBottom: "15px",
            background: "linear-gradient(90deg, #06b6d4, #3b82f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🌐 Cloud Storage App
        </h1>

        <p style={{ marginBottom: "25px", fontSize: "16px", opacity: 0.9 }}>
          Store, share, and access your files securely.
        </p>

        <div style={{ display: "flex", justifyContent: "space-around" }}>
          <Link
            href="/auth/login"
            style={{
              background: "linear-gradient(90deg, #06b6d4, #3b82f6)",
              padding: "12px 24px",
              borderRadius: "10px",
              color: "white",
              fontWeight: "bold",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
          >
            Login
          </Link>

          <Link
            href="/auth/register"
            style={{
              background: "linear-gradient(90deg, #f59e0b, #ef4444)",
              padding: "12px 24px",
              borderRadius: "10px",
              color: "white",
              fontWeight: "bold",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
