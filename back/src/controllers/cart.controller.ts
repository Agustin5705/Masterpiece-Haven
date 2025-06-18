import { Request, Response } from "express";
import {
  addToCartService,
  getCartService,
  removeFromCartService,
  checkoutCartService,
} from "../services/cart.service";

export const addToCart = async (req: Request, res: Response) => {
  try {
    const cartItem = await addToCartService(req.body);
    res.status(201).send(cartItem);
  } catch (error) {
    res.status(400).send((error as Error).message);
  }
};

export const getCart = async (req: Request, res: Response) => {
  const userId = Number(req.params.userId); // 🔹 Tomar `userId` desde `params`
  if (!userId) return res.status(400).send("Missing userId");

  const cartItems = await getCartService(userId);
  res.json(cartItems);
};

export const removeFromCart = async (req: Request, res: Response) => {
  const { userId } = req.body;
  const { productId } = req.params;

  await removeFromCartService(userId, Number(productId));
  res.status(200).send("Item removed from cart");
};

export const checkoutCart = async (req: Request, res: Response) => {
  try {
    const orderData = await checkoutCartService(req.body.userId);
    res.json(orderData); // 🔹 Devuelve la estructura esperada por `createOrderService`
  } catch (error) {
    res.status(400).send((error as Error).message);
  }
};
