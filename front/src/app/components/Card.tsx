"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { IProduct } from "../interfaces/product";

export default function Card({ id, name, price, stock, image }: IProduct) {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token); // 🔹 Convierte el token en booleano
  }, []);

  const handleAddToCart = () => {
    if (isAuth) {
      console.log("Agregar al carrito"); // 🔹 Aquí irá la lógica real de agregar productos
    } else {
      router.push("/login"); // 🔹 Redirige automáticamente al login si el usuario no está autenticado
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
          unoptimized
        />
      </Link>
      <h2 className="font-bold font-medieval text-3xl underline">{name}</h2>
      <p className="font-bold font-medieval">Price: ${price}</p>
      <p className="font-bold font-medieval">Stock: {stock}</p>
      <button
        onClick={handleAddToCart}
        className="mt-4 bg-sky text-deepBlack font-medieval p-2 rounded-lg border-2 border-snow shadow-md transition-all duration-300 hover:bg-snow hover:text-oak active:scale-95 animate-glowEffect"
      >
        Add to Cart
      </button>
    </article>
  );
}
