import express from "express";
import { generateToken } from "../utils/generateToken.js";

const router = express.Router();
const users = [];

router.post("/register", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });
  const user = { id: users.length + 1, email, password };
  users.push(user);
  res.json({ message: "User registered", user });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const token = generateToken(user);
  res.json({ token, user });
});

router.post("/logout", (req, res) => res.json({ message: "Logged out successfully" }));

export default router;
