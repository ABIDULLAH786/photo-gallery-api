import { Router } from "express";
import multer from "multer";
import { uploadPhoto, getPhotos, deletePhoto } from "../controllers/photoController";
import { protect } from "../middleware/authMiddleware";

const router = Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Upload new photo
router.post("/", protect, upload.single("image"), uploadPhoto);

// Get all user photos
router.get("/", protect, getPhotos);

// Delete photo by ID
router.delete("/:id", protect, deletePhoto);

export default router;
