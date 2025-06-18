import { Router } from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  checkoutCart,
} from "../controllers/cart.controller";
import checkLogin from "../middlewares/checkLogin.middleware";

const cartRouter = Router();

cartRouter.post("/add", checkLogin, addToCart);
cartRouter.get("/:userId", checkLogin, getCart);
cartRouter.delete("/remove/:productId", checkLogin, removeFromCart);
cartRouter.post("/checkout", checkLogin, checkoutCart);

export default cartRouter;
