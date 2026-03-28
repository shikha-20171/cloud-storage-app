import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
let linkShares = [];

// Create public link
router.post("/", protect, (req, res) => {
  const { resourceType, resourceId, expiresAt, password } = req.body;
  const link = {
    id: linkShares.length + 1,
    resourceType,
    resourceId,
    token: `token-${Date.now()}`,
    role: "viewer",
    expiresAt,
    password,
    createdBy: req.user.id
  };
  linkShares.push(link);
  res.json(link);
});

// Resolve public link
router.get("/:token", (req, res) => {
  const link = linkShares.find((l) => l.token === req.params.token);
  if (!link) return res.status(404).json({ error: "Link not found" });
  res.json(link);
});

// Delete public link
router.delete("/:id", protect, (req, res) => {
  linkShares = linkShares.filter((l) => l.id != req.params.id);
  res.json({ message: "Link deleted" });
});

export default router;   // <-- IMPORTANT
