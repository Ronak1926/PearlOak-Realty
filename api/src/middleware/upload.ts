import multer from "multer";
import type { Request } from "express";

const storage = multer.memoryStorage();

function fileFilter(
  _req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) {
  const mime = file.mimetype || "";
  const isImageByMime = mime.startsWith("image/");

  const name = file.originalname || "";
  const lowerName = name.toLowerCase();
  const allowedExt = [
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".webp",
    ".bmp",
    ".tiff",
    ".tif",
    ".heic",
    ".heif",
  ];
  const isImageByExt = allowedExt.some((ext) => lowerName.endsWith(ext));

  if (isImageByMime || isImageByExt) cb(null, true);
  else cb(new Error("Only image files are allowed"));
}

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

// Expect field name 'images'
export const uploadPropertyImages = upload.array("images", 6);
export const uploadAvatarImage = upload.single("avatar");
