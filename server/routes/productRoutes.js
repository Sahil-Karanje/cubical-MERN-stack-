import express from "express";
import { AddProduct, GetAllProducts, GetProductByID } from "../controllers/productController.js";
import {upload} from "../middlewares/upload.js"

const router = express.Router();

router.post(
  "/",
  upload.fields([{ name: "imageFile", maxCount: 1 }]),
  AddProduct
);
router.get("/", GetAllProducts);
router.get("/:id", GetProductByID);

export default router;
