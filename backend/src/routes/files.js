import { Router } from "express";
import { uploadSingleFile } from "../middlewares/upload.js";
import { requireAuth } from "../middlewares/auth.js";
import {
  uploadFile,
  listFiles,
  downloadSharedFile,
  deleteFile,
} from "../controllers/fileController.js";

const router = Router();

router.get("/share/:token", downloadSharedFile);
router.post("/upload", requireAuth, uploadSingleFile, uploadFile);
router.get("/", requireAuth, listFiles);
router.delete("/:id", requireAuth, deleteFile);

export default router;