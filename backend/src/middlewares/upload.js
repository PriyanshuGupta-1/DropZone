import multer from "multer";
import crypto from "crypto";
import path from "path";
import fs from "fs";

export const uploadDir = path.resolve(process.env.UPLOAD_DIR || "./uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = `${Date.now()}-${crypto.randomUUID()}${ext}`;
    cb(null, safeName);
  },
});

const maxSizeMb = Number(process.env.MAX_FILE_SIZE_MB) || 50;

export const uploadSingleFile = multer({
  storage,
  limits: { fileSize: maxSizeMb * 1024 * 1024 },
}).single("file");