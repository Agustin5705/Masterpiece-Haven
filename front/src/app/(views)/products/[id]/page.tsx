"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { notFound } from "next/navigation";
import { IProduct } from "../../../interfaces/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getProduct(id: string): Promise<IProduct | null> {
  try {
    if (!id) return null; // 🔹 Evitar llamadas con `undefined`
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Error al obtener producto:", error);
    return null;
  }
}

export default function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params); // 🔹 Extraer correctamente `params`
  const productId = resolvedParams.id; // 🔹 Acceder al ID sin errores

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [product, setProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchProduct = async () => {
      if (!productId) {
        setProduct(null); // 🔹 Evitar `notFound()` en `useEffect`
        return;
      }

      const fetchedProduct = await getProduct(productId);
      setProduct(fetchedProduct);
      setIsCheckingAuth(false);
    };

    fetchProduct();
  }, [router, productId]);

  if (isCheckingAuth) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-b from-oak/70 to-oak">
        <p className="text-snow font-medieval text-2xl text-center">
          Loading...
        </p>
      </div>
    );
  }

  if (!product) {
    return notFound(); // 🔹 Ejecutamos `notFound()` solo en el renderizado, no en `useEffect`
  }

  return (
    <main className="p-8 flex justify-center">
      <article className="border p-4 rounded shadow flex flex-col items-center w-[50vw] min-h-[45vw] bg-gradient-to-b from-oak/70 to-oak animate-fadeImage">
        <Image
          src={product.image}
          alt={product.name}
          width={250}
          height={350}
          className="w-[250px] h-[350px] object-cover mb-2 cursor-pointer"
        />
        <h1 className="text-2xl font-bold mb-4 font-medieval">
          {product.name}
        </h1>
        <p className="font-medieval font-bold">{product.description}</p>
        <p className="font-medieval font-bold">Price: ${product.price}</p>
        <p className="font-medieval font-bold">Stock: {product.stock}</p>
        <button className="mt-4 bg-sky text-deepBlack font-medieval p-2 rounded-lg border-2 border-snow shadow-md transition-all duration-300 hover:bg-snow hover:text-oak active:scale-95 animate-glowEffect">
          Add to Cart
        </button>
      </article>
    </main>
  );
}
