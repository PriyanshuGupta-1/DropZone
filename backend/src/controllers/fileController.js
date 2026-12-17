import crypto from "crypto";
import path from "path";
import fs from "fs/promises";
import FileItem from "../models/FileItem.js";
import { uploadDir } from "../middlewares/upload.js";

function resolveSafeUploadPath(storedName) {
  if (!storedName) return null;
  const safeName = path.basename(storedName);
  const resolvedRoot = path.resolve(uploadDir);
  const fullPath = path.resolve(resolvedRoot, safeName);
  if (fullPath === resolvedRoot || !fullPath.startsWith(resolvedRoot + path.sep)) {
    return null;
  }
  return fullPath;
}

export async function cleanupExpiredFiles(ownerId = null) {
  const now = new Date();
  const filter = {
    status: { $ne: "DELETED" },
    $or: [{ status: "EXPIRED" }, { expiresAt: { $lte: now } }],
  };
  if (ownerId) {
    filter.owner = ownerId;
  }

  const expiredDocs = await FileItem.find(filter);

  for (const doc of expiredDocs) {
    const filePath = resolveSafeUploadPath(doc.storedName);
    if (filePath) {
      await fs.rm(filePath, { force: true });
    }
    if (doc.status !== "EXPIRED") {
      doc.status = "EXPIRED";
      await doc.save();
    }
  }
}

export const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please attach a file under field 'file'" });
    }

    const expiryHours = Number(req.body.expiryHours);
    const validHours = Number.isFinite(expiryHours) && expiryHours > 0 ? expiryHours : 24;
    const expiresAt = new Date(Date.now() + validHours * 60 * 60 * 1000);
    const shareToken = crypto.randomBytes(16).toString("hex");

    const item = await FileItem.create({
      owner: req.userId,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      mimeType: req.file.mimetype,
      size: req.file.size,
      status: "UPLOADED",
      shareToken,
      expiresAt,
    });

    return res.status(201).json({
      id: item._id,
      originalName: item.originalName,
      size: item.size,
      mimeType: item.mimeType,
      status: item.status,
      shareToken: item.shareToken,
      expiresAt: item.expiresAt,
      createdAt: item.createdAt,
    });
  } catch (err) {
    next(err);
  }
};

export const listFiles = async (req, res, next) => {
  try {
    await cleanupExpiredFiles(req.userId);

    const docs = await FileItem.find({
      owner: req.userId,
      status: { $ne: "DELETED" },
    })
      .sort({ createdAt: -1 })
      .lean();

    const files = docs.map((doc) => ({
      id: doc._id,
      originalName: doc.originalName,
      size: doc.size,
      mimeType: doc.mimeType,
      status: doc.status,
      shareToken: doc.shareToken,
      expiresAt: doc.expiresAt,
      createdAt: doc.createdAt,
    }));

    return res.json({ files });
  } catch (err) {
    next(err);
  }
};

export const downloadSharedFile = async (req, res, next) => {
  try {
    const item = await FileItem.findOne({ shareToken: req.params.token });
    if (!item || item.status === "DELETED") {
      return res.status(404).json({ message: "File not found" });
    }

    if (new Date() > item.expiresAt || item.status === "EXPIRED") {
      const expiredPath = resolveSafeUploadPath(item.storedName);
      if (expiredPath) {
        await fs.rm(expiredPath, { force: true });
      }
      if (item.status !== "EXPIRED") {
        item.status = "EXPIRED";
        await item.save();
      }
      return res.status(410).json({ message: "Share link has expired" });
    }

    const filePath = resolveSafeUploadPath(item.storedName);
    if (!filePath) {
      return res.status(400).json({ message: "Invalid file path" });
    }

    try {
      await fs.access(filePath);
    } catch {
      return res.status(404).json({ message: "File missing on disk" });
    }

    return res.download(filePath, item.originalName);
  } catch (err) {
    next(err);
  }
};

export const deleteFile = async (req, res, next) => {
  try {
    const item = await FileItem.findOne({ _id: req.params.id, owner: req.userId });
    if (!item) {
      return res.status(404).json({ message: "File not found" });
    }

    const filePath = resolveSafeUploadPath(item.storedName);
    if (filePath) {
      await fs.rm(filePath, { force: true });
    }

    item.status = "DELETED";
    await item.save();

    return res.json({ message: "File deleted", id: item._id });
  } catch (err) {
    next(err);
  }
};