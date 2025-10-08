import express from "express";
import { getAllUsers, login, profile, register, updateProfile, updateRole } from "../controllers/AuthControllers.js";
import { protect } from "../middlewares/protect.js";

const router = express.Router();

router.post('/login',login);
router.post('/register',register);
router.get('/profile',protect,profile);
router.put('/update-profile',protect,updateProfile);
router.put('/update-role',protect,updateRole);
router.get('/allusers',protect,getAllUsers);

export default router;