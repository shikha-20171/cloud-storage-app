import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
let trash = [];

// 🗑️ List deleted items
router.get("/", protect, (req, res) => {
  const userTrash = trash.filter((t) => t.userId === req.user.id);
  res.json(userTrash);
});

// 🗑️ Move item to trash
router.post("/", protect, (req, res) => {
  const { resourceType, resourceId } = req.body;
  const item = { id: trash.length + 1, userId: req.user.id, resourceType, resourceId, deletedAt: new Date() };
  trash.push(item);
  res.json({ message: "Item moved to trash", item });
});

// ♻️ Restore item
router.post("/restore", protect, (req, res) => {
  const { resourceType, resourceId } = req.body;
  trash = trash.filter(
    (t) => !(t.userId === req.user.id && t.resourceType === resourceType && t.resourceId == resourceId)
  );
  res.json({ message: "Item restored" });
});

// 🧹 Purge items older than 30 days
router.delete("/purge", protect, (req, res) => {
  const now = new Date();
  trash = trash.filter((t) => {
    const diff = (now - new Date(t.deletedAt)) / (1000 * 60 * 60 * 24);
    return diff <= 30; // keep only items within 30 days
  });
  res.json({ message: "Old trash purged" });
});

export default router;
