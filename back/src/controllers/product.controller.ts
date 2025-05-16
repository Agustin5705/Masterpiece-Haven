import { Request, Response } from "express";
import { catchedController } from "../utils/catchedController";
import {
  getProductsService,
  getProductByIdService,
} from "../services/products.service";

export const getProducts = catchedController(
  async (req: Request, res: Response) => {
    const products = await getProductsService();
    res.json(products);
  }
);

export const getProductById = catchedController(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await getProductByIdService(Number(id)); // Convertimos el ID a número

    if (!product) return res.status(404).send("Producto no encontrado");

    res.json(product);
  }
);
