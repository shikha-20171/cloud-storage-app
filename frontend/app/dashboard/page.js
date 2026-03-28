"use client";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import UploadBox from "../components/UploadBox";
import Starred from "../components/Starred";
import Trash from "../components/Trash";
import Recent from "../components/Recent";
import Shared from "../components/Shared";
import FileList from "../components/FileList";

const STORAGE_KEY = "cloud-storage-drive-files";

const starterFiles = [
  {
    id: "starter-1",
    name: "Project Proposal.pdf",
    type: "application/pdf",
    sizeLabel: "1.2 MB",
    uploadedAt: "2026-03-27T08:30:00.000Z",
    lastOpenedAt: "2026-03-29T05:45:00.000Z",
    starred: true,
    sharedWith: ["team@company.com"],
    trashed: false,
  },
  {
    id: "starter-2",
    name: "Brand Assets.zip",
    type: "application/zip",
    sizeLabel: "8.4 MB",
    uploadedAt: "2026-03-26T11:15:00.000Z",
    lastOpenedAt: "2026-03-28T12:20:00.000Z",
    starred: false,
    sharedWith: ["design@company.com"],
    trashed: false,
  },
  {
    id: "starter-3",
    name: "Sprint Notes.docx",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    sizeLabel: "320 KB",
    uploadedAt: "2026-03-28T16:10:00.000Z",
    lastOpenedAt: "2026-03-29T07:05:00.000Z",
    starred: false,
    sharedWith: [],
    trashed: false,
  },
];

export default function Dashboard() {
  const [files, setFiles] = useState(starterFiles);
  const [activeView, setActiveView] = useState("My Drive");
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setFiles(parsed);
      }
    } catch (_error) {
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
  }, [files]);

  const filteredFiles = useMemo(() => {
    const query = searchValue.trim().toLowerCase();

    if (!query) return files;

    return files.filter((file) => {
      const haystack = [
        file.name,
        file.type,
        file.sizeLabel,
        ...file.sharedWith,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [files, searchValue]);

  const myDriveFiles = filteredFiles.filter((file) => !file.trashed);
  const recentFiles = [...myDriveFiles]
    .filter((file) => file.lastOpenedAt)
    .sort((a, b) => new Date(b.lastOpenedAt) - new Date(a.lastOpenedAt))
    .slice(0, 6);
  const starredFiles = myDriveFiles.filter((file) => file.starred);
  const sharedFiles = myDriveFiles.filter((file) => file.sharedWith.length > 0);
  const trashFiles = filteredFiles.filter((file) => file.trashed);

  const counts = {
    "My Drive": myDriveFiles.length,
    Shared: sharedFiles.length,
    Starred: starredFiles.length,
    Recent: recentFiles.length,
    Trash: trashFiles.length,
  };

  const addFile = (uploadedFile) => {
    const sizeInKb = Math.max(1, Math.round(uploadedFile.size / 1024));
    const sizeLabel = sizeInKb >= 1024 ? `${(sizeInKb / 1024).toFixed(1)} MB` : `${sizeInKb} KB`;

    const newFile = {
      id: crypto.randomUUID(),
      name: uploadedFile.name,
      type: uploadedFile.type || "file",
      sizeLabel,
      uploadedAt: new Date().toISOString(),
      lastOpenedAt: new Date().toISOString(),
      starred: false,
      sharedWith: [],
      trashed: false,
    };

    setFiles((current) => [newFile, ...current]);
    setActiveView("My Drive");
  };

  const handleOpen = (id) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id ? { ...file, lastOpenedAt: new Date().toISOString() } : file
      )
    );
  };

  const handleToggleStar = (id) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id ? { ...file, starred: !file.starred } : file
      )
    );
  };

  const handleShare = (id) => {
    const email = window.prompt("Share with email address:");
    if (!email) return;

    setFiles((current) =>
      current.map((file) =>
        file.id === id
          ? {
              ...file,
              sharedWith: file.sharedWith.includes(email)
                ? file.sharedWith
                : [...file.sharedWith, email],
            }
          : file
      )
    );
  };

  const handleTrash = (id) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id
          ? {
              ...file,
              trashed: true,
              starred: false,
            }
          : file
      )
    );
  };

  const handleRestore = (id) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id ? { ...file, trashed: false } : file
      )
    );
  };

  const sharedProps = {
    onOpen: handleOpen,
    onToggleStar: handleToggleStar,
    onShare: handleShare,
    onTrash: handleTrash,
  };

  const renderActiveView = () => {
    if (activeView === "Shared") {
      return (
        <Shared
          files={sharedFiles}
          emptyMessage="Abhi tak koi file share nahi hui hai."
          {...sharedProps}
        />
      );
    }

    if (activeView === "Starred") {
      return (
        <Starred
          files={starredFiles}
          emptyMessage="Important files ko star karo, wo yahan dikhengi."
          {...sharedProps}
        />
      );
    }

    if (activeView === "Recent") {
      return (
        <Recent
          files={recentFiles}
          emptyMessage="Jab files open karoge, recent activity yahan dikhegi."
          {...sharedProps}
        />
      );
    }

    if (activeView === "Trash") {
      return (
        <Trash
          files={trashFiles}
          emptyMessage="Trash empty hai."
          onRestore={handleRestore}
        />
      );
    }

    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
        <Recent
          files={recentFiles}
          emptyMessage="Jab files open karoge, recent activity yahan dikhegi."
          {...sharedProps}
        />
        <Starred
          files={starredFiles}
          emptyMessage="Important files ko star karo, wo yahan dikhengi."
          {...sharedProps}
        />
        <Shared
          files={sharedFiles}
          emptyMessage="Team ke saath share ki gayi files yahan aayengi."
          {...sharedProps}
        />
        <Trash
          files={trashFiles}
          emptyMessage="Trash empty hai."
          onRestore={handleRestore}
        />
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #2563eb, #9333ea)",
        color: "white",
      }}
    >
      <Sidebar activeItem={activeView} onSelect={setActiveView} counts={counts} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          activeView={activeView}
          totalFiles={myDriveFiles.length}
        />

        <div
          style={{
            flex: 1,
            padding: "30px",
            backdropFilter: "blur(12px)",
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: "20px",
            margin: "20px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: "bold",
                  margin: 0,
                  background: "linear-gradient(90deg, #06b6d4, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                📂 {activeView}
              </h2>
              <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.75)" }}>
                Upload, open, share, star aur restore karke apni drive ko manage karo.
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(90px, 1fr))",
                gap: "12px",
                minWidth: "min(100%, 420px)",
              }}
            >
              {Object.entries(counts).map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: "14px",
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "20px", fontWeight: 700 }}>{value}</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          <UploadBox onUpload={addFile} />

          <div style={{ marginTop: "24px" }}>
            <FileList
              title="All Files"
              files={myDriveFiles}
              emptyMessage="Abhi tak koi file upload nahi hui."
              onOpen={handleOpen}
              onToggleStar={handleToggleStar}
              onShare={handleShare}
              onTrash={handleTrash}
            />
          </div>

          <div style={{ marginTop: "30px" }}>{renderActiveView()}</div>
        </div>
      </div>
    </div>
  );
}
