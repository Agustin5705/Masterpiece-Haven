import { CartRepository } from "../repositories/cart.repository";
import { UserRepository } from "../repositories/user.repository";
import { OrderRepository } from "../repositories/order.repository";
import { ProductRepository } from "../repositories/product.repository";
import { Cart } from "../entities/Cart";
import { CartDto } from "../dtos/cart.dto";

export const addToCartService = async ({ userId, productId }: CartDto) => {
  const user = await UserRepository.findOneBy({ id: userId });
  const product = await ProductRepository.findOneBy({ id: productId });

  if (!user || !product) throw new Error("Invalid user or product");

  // 🔹 Verificar si el producto ya está en el carrito
  const existingItem = await CartRepository.findOne({
    where: { user: { id: userId }, product: { id: productId } },
  });

  if (existingItem) throw new Error("Product already in cart"); // 🔹 Evita duplicados

  const cartItem = CartRepository.create({ user, product });
  await CartRepository.save(cartItem);
  return cartItem;
};

export const getCartService = async (userId: number) => {
  return await CartRepository.find({
    where: { user: { id: userId } },
    relations: ["product"], // 🔹 Incluye los datos completos de los productos
  });
};

export const removeFromCartService = async (
  userId: number,
  productId: number
) => {
  await CartRepository.delete({
    user: { id: userId },
    product: { id: productId },
  });
};

export const checkoutCartService = async (userId: number) => {
  console.log("Executing checkoutCartService for user:", userId);
  const cartItems = await getCartService(userId);

  if (!cartItems.length) throw new Error("Cart is empty");

  const orderProducts = cartItems.map((item) => item.product);

  // 🔹 Crear nueva orden con estado inicial `pending`
  const newOrder = OrderRepository.create({
    user: { id: userId },
    products: orderProducts,
    status: "pending",
    date: new Date(),
  });

  await OrderRepository.save(newOrder);
  console.log("Attempting to delete cart items for user:", userId);
  const deleteResult = await CartRepository.createQueryBuilder()
    .delete()
    .from(Cart)
    .where('"userId" = :userId', { userId })
    .execute();

  console.log("Cart deletion result:", deleteResult);

  // 🔹 Actualizar el estado a `completed` después de procesar el pedido
  newOrder.status = "completed";
  await OrderRepository.save(newOrder); // 🔹 Guardar el cambio de estado

  return newOrder;
};
