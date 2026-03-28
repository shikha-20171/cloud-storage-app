export default function Sidebar({ activeItem, onSelect, counts }) {
  const menuItems = ["My Drive", "Shared", "Starred", "Recent", "Trash"];

  return (
    <div style={{
      width: "220px",
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(10px)",
      padding: "20px",
      borderRadius: "20px",
      margin: "20px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
    }}>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {menuItems.map((item, idx) => (
          <li key={idx} style={{
            marginBottom: "15px",
            padding: "10px 12px",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "0.3s",
            backgroundColor: activeItem === item ? "rgba(255,255,255,0.28)" : "transparent",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.3)"}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = activeItem === item ? "rgba(255,255,255,0.28)" : "transparent"}
            onClick={() => onSelect?.(item)}
          >
            <span>{item}</span>
            <span style={{
              fontSize: "12px",
              background: "rgba(255,255,255,0.14)",
              borderRadius: "999px",
              padding: "4px 8px"
            }}>
              {counts?.[item] ?? 0}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
