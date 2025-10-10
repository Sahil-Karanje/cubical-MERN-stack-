import { addProductService, getAllProductsService, getProductByIDService } from "../services/productServices.js";

export const AddProduct = async (req, res) => {
  try {
    const { name, info } = req.body;

    let imageUrl = null;
    if (req.files?.imageFile?.[0]) {
      imageUrl = `/uploads/${req.files.imageFile[0].filename}`;
    }

    const newProduct = await addProductService({
      name,
      info,
      imgUrl: imageUrl,
    });

    res.status(201).json({
      message: "✅ Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const GetAllProducts = async (req, res) => {
  try {
    const products = await getAllProductsService();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const GetProductByID = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getProductByIDService(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};