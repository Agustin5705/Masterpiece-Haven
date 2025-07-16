"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ICartItem } from "@/app/interfaces/cartitem";

export function useCartManager() {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [cart, setCart] = useState<ICartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));
    if (!token || !userId || userId === 0) {
      router.push("/login");
      return;
    }
    setIsCheckingAuth(false);
    fetchCart(userId, token);
  }, [router]);

  useEffect(() => {
    const total = cart.reduce(
      (sum, item) => sum + Number(item.product.price),
      0
    );
    setTotalPrice(total);
  }, [cart]);

  async function fetchCart(userId: number, token: string) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/${userId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
        }
      );

      if (res.status === 404) {
        setCart([]);
        setTotalPrice(0);
        return;
      }

      if (!res.ok) throw new Error("Failed to fetch cart items.");
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error("Fetch cart error:", err);
    }
  }

  async function handlePurchase() {
    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));
    if (!token || !userId || userId === 0) return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/checkout`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            userId,
            products: cart.map((item) => item.product.id),
          }),
        }
      );

      if (!res.ok) throw new Error("Checkout failed.");
      setCart([]);
      setTotalPrice(0);
      router.refresh();
      window.location.reload();
    } catch (err) {
      console.error("Purchase error:", err);
    }
  }

  async function handleRemove(productId: number) {
    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));
    if (!token || !userId || userId === 0) return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/remove/${productId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({ userId }),
        }
      );

      if (!res.ok) throw new Error("Remove failed.");
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      window.location.reload();
    } catch (err) {
      console.error("Remove error:", err);
    }
  }

  return {
    cart,
    totalPrice,
    isCheckingAuth,
    handlePurchase,
    handleRemove,
  };
}
