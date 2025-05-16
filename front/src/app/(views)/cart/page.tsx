"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { prototypeProducts } from "../../helpers/prototypeproducts";
import CartItem from "../../components/CartItem";
import Link from "next/link";

export default function Cart() {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return; // 🔹 Detener ejecución inmediatamente si no hay token
    }
    setIsCheckingAuth(false); // 🔹 Solo permitir el renderizado si hay autenticación válida
  }, [router]);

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
    <main className="p-8">
      <h1 className="text-3xl font-bold font-medieval text-snow mb-6">
        Your Current Orders
      </h1>

      {prototypeProducts.length > 0 ? (
        <ul className="space-y-4">
          {prototypeProducts.map((product) => (
            <CartItem key={product.id} {...product} />
          ))}
        </ul>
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
