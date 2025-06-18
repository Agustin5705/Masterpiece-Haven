import { Request, Response, Router } from "express";
import validateUserRegister from "../middlewares/userRegister.middleware";
import validateUserLogin from "../middlewares/userLogin.middleware";
import { login, registerUser } from "../controllers/user.controller";
import checkLogin from "../middlewares/checkLogin.middleware";
import { OrderRepository } from "../repositories/order.repository";

const usersRouter = Router();

usersRouter.post("/register", validateUserRegister, registerUser);

usersRouter.post("/login", validateUserLogin, login);

usersRouter.get("/orders", checkLogin, async (req: Request, res: Response) => {
  const { userId } = req.body;
  const orders = await OrderRepository.find({
    relations: ["products"],
    where: { user: { id: userId } },
  });

  res.send(orders);
});

import { UserRepository } from "../repositories/user.repository"; // 🔹 Importar UserRepository

usersRouter.get("/:id", checkLogin, async (req: Request, res: Response) => {
  const { id } = req.params; // 🔹 Extraer `id` de la URL
  const user = await UserRepository.findOne({
    where: { id: Number(id) }, // 🔹 Buscar usuario por ID
    relations: ["orders"], // 🔹 Opcional: incluir el historial de compras
  });

  if (!user) return res.status(404).send({ message: "User not found" });

  res.send(user);
});

export default usersRouter;
