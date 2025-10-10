import express from "express";
import { createMessage, getAllMessages, getUserMessages, sendReply } from "../controllers/messageController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createMessage);          
router.get("/", protect, getAllMessages);       
router.get("/my", protect, getUserMessages);   
router.put("/:id/reply", protect, sendReply);     

export default router;
