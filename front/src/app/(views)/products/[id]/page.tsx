"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { notFound } from "next/navigation";
import { IProduct } from "../../../interfaces/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getProduct(id: string): Promise<IProduct | null> {
  try {
    if (!id) return null;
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
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token); // 🔹 Convertir el token en booleano

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchProduct = async () => {
      if (!productId) {
        setProduct(null);
        setIsCheckingAuth(false);
        return;
      }

      try {
        const fetchedProduct = await getProduct(productId);
        setProduct(fetchedProduct);
      } catch (error) {
        console.error("Error fetching product:", error);
      }

      setIsCheckingAuth(false); // 🔹 Siempre marcar como completado
    };

    fetchProduct();
  }, [router, productId]);

  const handleAddToCart = async () => {
    if (!isAuth) {
      router.push("/login");
      return;
    }

    const token = localStorage.getItem("token");
    const userId = Number(localStorage.getItem("userId"));

    if (!token || !userId || userId === 0) {
      console.error("Error: User is not authenticated.");
      return;
    }

    if (!product || product.stock < 1) {
      console.error("Error: Product is out of stock.");
      return;
    }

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

      const responseText = await response.text(); // 🔹 Leer el mensaje del backend

      if (
        response.status === 400 &&
        responseText.includes("Product already in cart")
      ) {
        console.warn("Product is already in the cart. Not adding again."); // 🔹 Mensaje claro en lugar de error
        return;
      }

      if (!response.ok)
        throw new Error(`Failed to add product: ${responseText}`);

      console.log(`Product ${product.id} added to cart successfully.`);
      window.location.reload();
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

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
    return notFound();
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
        <button
          onClick={handleAddToCart}
          disabled={product.stock < 1} // 🔹 Deshabilitar si no hay stock
          className={`mt-4 p-2 rounded-lg border-2 shadow-md transition-all duration-300 active:scale-95 
    ${
      product.stock < 1
        ? "bg-gray-500 text-gray-300 cursor-not-allowed"
        : "bg-sky text-deepBlack border-snow hover:bg-snow hover:text-oak"
    }`}
        >
          {product.stock < 1 ? "Coming Soon" : "Add to Cart"}
        </button>
      </article>
    </main>
  );
}
