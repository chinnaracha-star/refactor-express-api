import express from "express";
import * as productController from "../controllers/productController.js";
import { validateProduct } from "../middlewares/productValidation.js";

const productRoute = express.Router();

productRoute.get("/", productController.getAllProducts);
productRoute.get("/:id", productController.getProductById);
productRoute.post("/", validateProduct, productController.createProduct);
productRoute.put("/:id", validateProduct, productController.updateProduct);
productRoute.delete("/:id", productController.deleteProduct);

export default productRoute;
