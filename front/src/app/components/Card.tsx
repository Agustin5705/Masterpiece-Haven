"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { IProduct } from "../interfaces/product";

export default function Card({ id, name, price, stock, image }: IProduct) {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [feedback, setFeedback] = useState(false);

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
    const productId = id;

    if (!token || !userId || userId === 0) {
      console.error("Error: User is not authenticated.");
      return;
    }

    try {
      console.log(
        "Sending to cart API:",
        JSON.stringify({ userId, productId })
      );

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({ userId, productId }),
        }
      );

      const responseText = await response.text();

      if (
        response.status === 400 &&
        responseText.includes("Product already in cart")
      ) {
        console.warn("Product is already in the cart. Not adding again.");
        return;
      }

      if (!response.ok)
        throw new Error(`Failed to add product: ${responseText}`);

      setFeedback(true);
      setTimeout(() => {
        setFeedback(false);
        window.location.reload();
      }, 1500);
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

  return (
    <article className="border p-4 rounded shadow flex flex-col items-center bg-gradient-to-b from-oak/70 to-oak">
      <Link href={`/products/${id}`} passHref>
        <Image
          src={image}
          alt={name}
          width={350}
          height={450}
          className="w-[250px] h-[350px] object-cover mb-2 cursor-pointer"
          priority
          unoptimized
        />
      </Link>
      <h2 className="font-bold font-medieval text-3xl underline">{name}</h2>
      <p className="font-bold font-medieval">Price: ${price}</p>
      <p className="font-bold font-medieval">Stock: {stock}</p>
      <button
        onClick={handleAddToCart}
        disabled={stock < 1}
        className={`mt-4 p-2 rounded-lg border-2 shadow-md transition-all duration-300 active:scale-95 
    ${
      stock < 1
        ? "bg-gray-500 text-gray-300 cursor-not-allowed"
        : "bg-sky text-deepBlack border-snow hover:bg-snow hover:text-oak"
    }`}
      >
        {stock < 1 ? "Coming Soon" : "Add to Cart"}
      </button>
      {feedback && (
        <p className="mt-3 bg-emerald-700 text-white px-4 py-1 rounded shadow font-bold text-sm">
          Item added to cart.
        </p>
      )}
    </article>
  );
}
