export default function Navbar({ searchValue, onSearchChange, activeView, totalFiles }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.2)",
      backdropFilter: "blur(10px)",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderRadius: "12px",
      margin: "20px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
    }}>
      <div>
        <h1 style={{ fontWeight: "bold", fontSize: "20px", margin: 0 }}>🌐 Cloud Storage</h1>
        <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.75)", fontSize: "13px" }}>
          {activeView} • {totalFiles} active files
        </p>
      </div>
      <input
        value={searchValue}
        onChange={(e) => onSearchChange?.(e.target.value)}
        placeholder="Search files..."
        style={{
          width: "280px",
          maxWidth: "100%",
          padding: "10px 14px",
          borderRadius: "10px",
          border: "1px solid rgba(255,255,255,0.18)",
          background: "rgba(255,255,255,0.12)",
          color: "white",
          outline: "none",
        }}
      />
    </div>
  );
}
