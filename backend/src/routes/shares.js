import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
let shares = [];

router.post("/", protect, (req, res) => {
  const { resourceType, resourceId, granteeUserId, role } = req.body;
  const share = { id: shares.length + 1, resourceType, resourceId, granteeUserId, role, createdBy: req.user.id };
  shares.push(share);
  res.json(share);
});

router.get("/:resourceType/:resourceId", protect, (req, res) => {
  const list = shares.filter((s) => s.resourceType === req.params.resourceType && s.resourceId == req.params.resourceId);
  res.json(list);
});

router.delete("/:id", protect, (req, res) => {
  shares = shares.filter((s) => s.id != req.params.id);
  res.json({ message: "Share removed" });
});

export default router;
