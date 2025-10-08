import express from "express";
import { protect } from "../middlewares/protect.js";
import { addMessage, getAllMessages, getMessages, sendReply } from "../controllers/MessageController.js";

const router = express.Router();

router.post('/',protect,addMessage);
router.get('/',protect,getMessages);
router.get('/getallmessages',protect,getAllMessages);
router.put("/reply/:id",sendReply);

export default router;