import express from "express";
import {
  register,
  login,
  getAllUsers,
  profile,
  updateProfile,
  updateUserRole
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";


const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected routes
router.get("/profile", protect, profile);
router.put("/profile", protect, updateProfile);

// // Admin only actions
router.put("/role/:id", protect, updateUserRole);
router.get("/all", protect, getAllUsers);

export default router;
