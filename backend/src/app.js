import express from "express";
import cors from "cors";
import multer from "multer";
import authRouter from "./routes/auth.js";
import filesRouter from "./routes/files.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, storage: "local-disk" });
});

app.use("/api/auth", authRouter);
app.use("/api/files", filesRouter);

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  return res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

export default app;