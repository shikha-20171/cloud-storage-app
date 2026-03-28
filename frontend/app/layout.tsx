import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cloud Storage App",
  description: "Securely store, share, and manage your files",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          background: "linear-gradient(135deg, #2563eb, #9333ea)",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Global Wrapper */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backdropFilter: "blur(12px)",
            backgroundColor: "rgba(255,255,255,0.08)",
            borderRadius: "20px",
            margin: "20px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
            overflow: "hidden",
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
