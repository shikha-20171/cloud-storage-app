import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
let files = [];

router.post("/init", protect, (req, res) => {
  const { name, mimeType, sizeBytes, folderId } = req.body;
  const file = {
    id: files.length + 1,
    name,
    mimeType,
    sizeBytes,
    folderId: folderId || null,
    ownerId: req.user.id,
    status: "uploading"
  };
  files.push(file);
  res.json({ fileId: file.id, storageKey: `fake/${file.id}-${name}` });
});

router.post("/complete", protect, (req, res) => {
  const { fileId } = req.body;
  const file = files.find((f) => f.id == fileId);
  if (!file) return res.status(404).json({ error: "File not found" });
  file.status = "ready";
  res.json({ message: "Upload complete", file });
});

router.get("/:id", protect, (req, res) => {
  const file = files.find((f) => f.id == req.params.id);
  if (!file) return res.status(404).json({ error: "File not found" });
  res.json(file);
});

router.delete("/:id", protect, (req, res) => {
  files = files.filter((f) => f.id != req.params.id);
  res.json({ message: "File deleted" });
});

export default router;
