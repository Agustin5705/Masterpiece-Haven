"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CartItem from "../../components/CartItem";
import Link from "next/link";
import { IProduct } from "../../interfaces/product";
import { ICartItem } from "@/app/interfaces/cartitem";

export default function Cart() {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [cart, setCart] = useState<ICartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId")); // 🔹 Convertir `userId` a número

    if (!token || !userId || userId === 0) {
      router.push("/login");
      return;
    }
    setIsCheckingAuth(false);

    const fetchCart = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = Number(localStorage.getItem("userId"));

        if (!token || !userId || userId === 0) {
          router.push("/login");
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/cart/${userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: token,
            },
          }
        );

        const responseText = await response.text(); // 🔹 Obtener el contenido en texto para evitar doble lectura de `.json()`
        console.log("Cart API response:", responseText); // 🔹 Verificar qué devuelve el backend

        if (response.status === 404) {
          setCart([]);
          setTotalPrice(0);
          return;
        }

        if (!response.ok) {
          console.error(
            `Error fetching cart: ${response.status} - ${responseText}`
          );
          throw new Error("Failed to fetch cart items.");
        }

        const cartData = JSON.parse(responseText); // 🔹 Convertir el texto en JSON
        console.log("Cart data received from API:", cartData);

        setCart(cartData);

        const total = cartData.reduce(
          (sum: number, product: IProduct) => sum + product.price,
          0
        );
        setTotalPrice(total);
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCart();
  }, [router, cart.length]);

  useEffect(() => {
    console.log("Cart state before total calculation:", cart); // 🔹 Verificar datos actuales

    const total = cart.reduce(
      (sum: number, cartItem: ICartItem) =>
        sum + Number(cartItem.product.price),
      0
    );

    if (!isNaN(total)) {
      setTotalPrice(total);
    } else {
      console.error("Total price calculation resulted in NaN.");
    }
  }, [cart]); // 🔹 Se ejecuta cada vez que `cart` cambia

  const handlePurchase = async () => {
    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));

    if (!token || !userId || userId === 0) {
      console.error("Error: User is not authenticated.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/checkout`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            userId,
            products: cart.map((cartItem) => cartItem.product.id),
          }),
        }
      );

      console.log("🚀 Purchase request status:", response.status);
      const responseText = await response.text();
      console.log("📝 Purchase API response:", responseText);

      if (response.status === 200) {
        setCart([]); // 🔹 Vaciar el carrito
        setTotalPrice(0);
        console.log("✅ Cart emptied after successful purchase.");

        router.refresh(); // 🔹 Recargar la página para actualizar el historial de compras
      } else {
        console.error(`❌ Unexpected response: ${responseText}`);
      }
      window.location.reload();
    } catch (error) {
      console.error("❌ Purchase error:", error);
    }
  };

  const handleRemoveFromCart = async (productId: number) => {
    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));

    if (!token || !userId || userId === 0) {
      console.error("Error: User is not authenticated.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/remove/${productId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({ userId }), // 🔹 Enviar `userId` en el cuerpo
        }
      );

      if (!response.ok) throw new Error("Failed to remove product from cart.");

      // 🔹 Actualizar el estado eliminando el producto localmente
      setCart(cart.filter((product) => product.id !== productId));

      // 🔹 Recalcular el precio total
      console.log("Cart state before total calculation:", cart);
      const total = cart.reduce(
        (sum: number, cartItem: ICartItem) =>
          sum + Number(cartItem.product.price),
        0
      );

      setTotalPrice(total);

      console.log(`Product ${productId} removed from cart.`);
      window.location.reload();
    } catch (error) {
      console.error("Error removing product from cart:", error);
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-b from-oak/70 to-oak">
        <p className="text-snow font-medieval text-2xl text-center">
          Your cart is loading, please wait...
        </p>
      </div>
    );
  }

  return (
    <main className="p-8 min-h-screen flex flex-col items-center text-center">
      <h1 className="text-3xl font-bold font-medieval text-snow mb-6">
        Your Current Orders
      </h1>

      {cart.length > 0 ? (
        <>
          <ul className="space-y-4">
            {cart.map((cartItem) => (
              <CartItem
                key={cartItem.product.id}
                {...cartItem.product}
                onRemove={() => handleRemoveFromCart(cartItem.product.id)}
              />
            ))}
          </ul>

          {/* 🔹 Mostrar total de la compra */}
          <p className="text-2xl font-bold text-snow mt-6">
            Total: ${totalPrice}
          </p>

          {/* 🔹 Botón para completar compra */}
          <button
            onClick={handlePurchase}
            className="mt-4 bg-sky text-deepBlack font-medieval p-2 rounded-lg border-2 border-snow shadow-md transition-all duration-300 hover:bg-snow hover:text-oak active:scale-95"
          >
            Complete Purchase
          </button>
        </>
      ) : (
        <div className="flex flex-col items-center text-center">
          <p className="text-xl text-snow font-medieval">
            There are no pending orders.
          </p>
          <Link
            href="/products"
            className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 transition-transform duration-300 active:scale-95"
          >
            Find your next masterpiece here
          </Link>
        </div>
      )}
    </main>
  );
}
