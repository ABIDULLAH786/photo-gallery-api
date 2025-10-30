import { Router } from "express";
import { getProfile, getUserById, deleteUser, getAllUsers, updateUser } from "../controllers/userController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

// Secure routes
router.get("/profile", protect, getProfile);
router.delete("/:id", protect, deleteUser);
router.put("/update", protect, updateUser);

// Public routes
router.get("/", getAllUsers);
router.get("/:id", getUserById);

export default router;
