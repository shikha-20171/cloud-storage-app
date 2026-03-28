"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "../../src/api";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    if (!email || !password) {
      alert("Email aur password dono required hain.");
      return;
    }

    try {
      setLoading(true);
      const data = await registerUser(email, password);
      alert(data.message || "User registered");
      router.push("/auth/login");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #10b981, #3b82f6)"
    }}>
      <div style={{
        backdropFilter: "blur(12px)", backgroundColor: "rgba(255,255,255,0.15)",
        borderRadius: "15px", padding: "40px", width: "350px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)", color: "white"
      }}>
        <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px", textAlign: "center" }}>Register</h2>
        <input style={{ width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "none" }}
          placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={{ width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "none" }}
          type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button style={{
          width: "100%", padding: "12px", borderRadius: "8px",
          background: "linear-gradient(90deg, #f59e0b, #ef4444)",
          color: "white", fontWeight: "bold", border: "none", cursor: "pointer",
          opacity: loading ? 0.7 : 1
        }} onClick={handleRegister}>
          {loading ? "Signing Up..." : "Sign Up"}
        </button>
      </div>
    </div>
  );
}
