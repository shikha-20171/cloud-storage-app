import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
let folders = [];

router.post("/", protect, (req, res) => {
  const { name, parentId } = req.body;
  const folder = { id: folders.length + 1, name, parentId: parentId || null, ownerId: req.user.id };
  folders.push(folder);
  res.json(folder);
});

router.get("/:id", protect, (req, res) => {
  const folder = folders.find((f) => f.id == req.params.id);
  if (!folder) return res.status(404).json({ error: "Folder not found" });
  res.json(folder);
});

router.patch("/:id", protect, (req, res) => {
  const folder = folders.find((f) => f.id == req.params.id);
  if (!folder) return res.status(404).json({ error: "Folder not found" });
  folder.name = req.body.name || folder.name;
  res.json(folder);
});

router.delete("/:id", protect, (req, res) => {
  folders = folders.filter((f) => f.id != req.params.id);
  res.json({ message: "Folder deleted" });
});

export default router;
