"use client";

type DriveFile = {
  id: string;
  name: string;
  type: string;
  sizeLabel: string;
  uploadedAt: string;
  lastOpenedAt: string | null;
  starred: boolean;
  sharedWith: string[];
  trashed: boolean;
};

type FileListProps = {
  title: string;
  files: DriveFile[];
  emptyMessage: string;
  onOpen?: (id: string) => void;
  onToggleStar?: (id: string) => void;
  onShare?: (id: string) => void;
  onTrash?: (id: string) => void;
  onRestore?: (id: string) => void;
};

function formatDate(value: string | null) {
  if (!value) return "Never opened";

  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function FileList({
  title,
  files,
  emptyMessage,
  onOpen,
  onToggleStar,
  onShare,
  onTrash,
  onRestore,
}: FileListProps) {
  return (
    <div
      style={{
        background: "rgba(15, 23, 42, 0.28)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "18px",
        padding: "20px",
        minHeight: "220px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "18px",
          gap: "12px",
        }}
      >
        <h3 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>{title}</h3>
        <span
          style={{
            fontSize: "13px",
            color: "rgba(255,255,255,0.72)",
            background: "rgba(255,255,255,0.08)",
            padding: "6px 10px",
            borderRadius: "999px",
          }}
        >
          {files.length} item{files.length === 1 ? "" : "s"}
        </span>
      </div>

      {files.length === 0 ? (
        <div
          style={{
            border: "1px dashed rgba(255,255,255,0.2)",
            borderRadius: "14px",
            padding: "24px",
            color: "rgba(255,255,255,0.72)",
            textAlign: "center",
          }}
        >
          {emptyMessage}
        </div>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {files.map((file) => (
            <div
              key={file.id}
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "16px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 700 }}>{file.name}</div>
                  <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.68)", marginTop: "6px" }}>
                    {file.type || "Unknown"} • {file.sizeLabel}
                  </div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.56)", marginTop: "8px" }}>
                    Uploaded {formatDate(file.uploadedAt)}
                  </div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.56)", marginTop: "4px" }}>
                    Recent activity: {formatDate(file.lastOpenedAt)}
                  </div>
                  {file.sharedWith.length > 0 && (
                    <div style={{ fontSize: "12px", color: "#bfdbfe", marginTop: "8px" }}>
                      Shared with {file.sharedWith.join(", ")}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    minWidth: "60px",
                    textAlign: "right",
                    color: file.starred ? "#facc15" : "rgba(255,255,255,0.4)",
                    fontSize: "22px",
                  }}
                >
                  {file.starred ? "★" : "☆"}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginTop: "14px",
                }}
              >
                {!file.trashed && onOpen && (
                  <button
                    onClick={() => onOpen(file.id)}
                    style={actionButtonStyle("#06b6d4", "#2563eb")}
                  >
                    Open
                  </button>
                )}
                {!file.trashed && onToggleStar && (
                  <button
                    onClick={() => onToggleStar(file.id)}
                    style={actionButtonStyle("#f59e0b", "#f97316")}
                  >
                    {file.starred ? "Unstar" : "Star"}
                  </button>
                )}
                {!file.trashed && onShare && (
                  <button
                    onClick={() => onShare(file.id)}
                    style={actionButtonStyle("#8b5cf6", "#6366f1")}
                  >
                    Share
                  </button>
                )}
                {!file.trashed && onTrash && (
                  <button
                    onClick={() => onTrash(file.id)}
                    style={actionButtonStyle("#ef4444", "#dc2626")}
                  >
                    Move to Trash
                  </button>
                )}
                {file.trashed && onRestore && (
                  <button
                    onClick={() => onRestore(file.id)}
                    style={actionButtonStyle("#22c55e", "#16a34a")}
                  >
                    Restore
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function actionButtonStyle(from: string, to: string) {
  return {
    background: `linear-gradient(135deg, ${from}, ${to})`,
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "10px 14px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer" as const,
  };
}
