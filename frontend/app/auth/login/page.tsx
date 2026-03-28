"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../../src/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Email aur password dono required hain.");
      return;
    }

    try {
      setLoading(true);
      const data = await loginUser(email, password);
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      alert("Login successful");
      router.push("/dashboard");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #2563eb, #9333ea)"
    }}>
      <div style={{
        backdropFilter: "blur(12px)", backgroundColor: "rgba(255,255,255,0.15)",
        borderRadius: "15px", padding: "40px", width: "350px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)", color: "white"
      }}>
        <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px", textAlign: "center" }}>Login</h2>
        <input style={{ width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "none" }}
          placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={{ width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "none" }}
          type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button style={{
          width: "100%", padding: "12px", borderRadius: "8px",
          background: "linear-gradient(90deg, #06b6d4, #3b82f6)",
          color: "white", fontWeight: "bold", border: "none", cursor: "pointer",
          opacity: loading ? 0.7 : 1
        }} onClick={handleLogin}>
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </div>
    </div>
  );
}
