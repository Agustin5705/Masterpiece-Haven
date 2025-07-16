"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { IProduct } from "@/app/interfaces/product";

export default function ProductClient({ product }: { product: IProduct }) {
  const router = useRouter();
  const [confirmation, setConfirmation] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token);
  }, []);

  const handleAddToCart = async () => {
    if (!isAuth) {
      router.push("/login");
      return;
    }

    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));

    if (!token || !userId || userId === 0 || !product || product.stock < 1)
      return;

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({ userId, productId: product.id }),
        }
      );

      const responseText = await response.text();

      if (
        response.status === 400 &&
        responseText.includes("Product already in cart")
      ) {
        console.warn("Product is already in the cart.");
        return;
      }

      if (!response.ok) throw new Error(`Failed: ${responseText}`);

      setConfirmation(true);
      setTimeout(() => {
        setConfirmation(false);
        window.location.reload();
      }, 1500);
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  return (
    <main className="p-8 flex justify-center">
      <article className="border p-4 rounded shadow flex flex-col items-center w-[50vw] bg-gradient-to-b from-oak/70 to-oak">
        <Image
          src={product.image}
          alt={product.name}
          width={250}
          height={350}
          className="w-[250px] h-[350px] object-cover mb-2"
        />
        <h1 className="text-2xl font-bold mb-4 font-medieval">
          {product.name}
        </h1>
        <p className="font-medieval font-bold">{product.description}</p>
        <p className="font-medieval font-bold">Price: ${product.price}</p>
        <p className="font-medieval font-bold">Stock: {product.stock}</p>
        <button
          onClick={handleAddToCart}
          disabled={product.stock < 1}
          className={`mt-4 p-2 rounded-lg shadow active:scale-95 ${
            product.stock < 1
              ? "bg-gray-500 text-gray-300 cursor-not-allowed"
              : "bg-sky text-deepBlack border-snow hover:bg-snow hover:text-oak"
          }`}
        >
          {product.stock < 1 ? "Coming Soon" : "Add to Cart"}
        </button>
        {confirmation && (
          <p className="mt-3 bg-emerald-700 text-white px-4 py-1 rounded shadow font-bold text-sm">
            The item has been added to your cart.
          </p>
        )}
      </article>
    </main>
  );
}
