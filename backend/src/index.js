import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import folderRoutes from "./routes/folders.js";
import fileRoutes from "./routes/files.js";
import shareRoutes from "./routes/shares.js";
import linkShareRoutes from "./routes/linkShares.js";
import starRoutes from "./routes/stars.js";
import trashRoutes from "./routes/trash.js";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/folders", folderRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/shares", shareRoutes);
app.use("/api/link-shares", linkShareRoutes);
app.use("/api/stars", starRoutes);
app.use("/api/trash", trashRoutes);

app.get("/", (req, res) => res.send("Backend running ✅"));

const PORT = 5001;

// ✅ Bind only to localhost (127.0.0.1) to avoid conflict with ControlCenter
app.listen(PORT, "127.0.0.1", () => {
  console.log(`✅ Server started on http://127.0.0.1:${PORT}`);
});
