"use client";

import { deleteFile, restoreFile, starFile, shareFile } from "../src/api";

export default function FileActions({ id }: { id: string }) {
  return (
    <span style={{ marginLeft: "10px" }}>
      <button onClick={() => deleteFile(id)}>🗑️ Delete</button>
      <button onClick={() => restoreFile(id)}>♻️ Restore</button>
      <button onClick={() => starFile(id)}>⭐ Star</button>
      <button onClick={() => shareFile(id, "friend@example.com")}>📤 Share</button>
    </span>
  );
}
