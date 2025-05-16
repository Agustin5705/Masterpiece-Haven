import { Router } from "express";
import { getProducts, getProductById } from "../controllers/product.controller";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProductById); // Nueva ruta

export default router;
