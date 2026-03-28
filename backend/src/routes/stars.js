import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
let stars = [];

// ⭐ Add star
router.post("/", protect, (req, res) => {
  const { resourceType, resourceId } = req.body;
  const star = { userId: req.user.id, resourceType, resourceId };
  stars.push(star);
  res.json({ message: "Star added", star });
});

// ⭐ Remove star
router.delete("/", protect, (req, res) => {
  const { resourceType, resourceId } = req.body;
  stars = stars.filter(
    (s) => !(s.userId === req.user.id && s.resourceType === resourceType && s.resourceId == resourceId)
  );
  res.json({ message: "Star removed" });
});

// ⭐ List stars for current user
router.get("/", protect, (req, res) => {
  const userStars = stars.filter((s) => s.userId === req.user.id);
  res.json(userStars);
});

export default router;
