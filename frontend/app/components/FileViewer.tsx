"use client";

import { useState, useEffect } from "react";
import { File, getFiles } from "../src/api";

export default function FileViewer({ id }: { id: string }) {
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    getFiles<File>(`files/${id}`).then(setFile);
  }, [id]);

  if (!file) return <p>Loading...</p>;

  return (
    <div>
      <h3>{file.name}</h3>
      <p>Type: {file.type}</p>
      <a href={`/uploads/${file.name}`} target="_blank">Open File</a>
    </div>
  );
}
