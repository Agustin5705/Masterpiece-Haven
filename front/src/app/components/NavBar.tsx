"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [pendingOrders, setPendingOrders] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token);

    const userId = Number(localStorage.getItem("userId"));

    if (!token || !userId || userId === 0) return;

    const fetchCart = async () => {
      try {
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

        if (!response.ok) throw new Error("Failed to fetch cart");

        const cartData = await response.json();
        setPendingOrders(cartData.length);
      } catch (error) {
        console.error("Error fetching cart:", error);
        setPendingOrders(0);
      }
    };

    fetchCart();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setIsAuth(false);
    router.push("/login");
  };

  return (
    <nav className="relative w-full h-20 overflow-hidden border-b-2">
      <div
        className="absolute w-[100%] h-[300%] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://ik.imagekit.io/o9qjvzw7n/white-cumulus-clouds-in-a-summer-sky.jpg?updatedAt=1747052791794')",
        }}
      ></div>

      <ul className="relative z-10 flex space-x-4 justify-center gap-10 p-4">
        <li>
          <Link
            href="/"
            className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/products"
            className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10"
          >
            Products
          </Link>
        </li>

        {/* Solo usuarios autenticados ven estos enlaces */}
        {isAuth && (
          <>
            <li>
              <Link
                href="/dashboard"
                className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10 gap-2 "
              >
                Cart
                {pendingOrders > 0 && (
                  <span className="bg-gradient-to-t from-sky/80 to-sky/30 text-snow px-2 py-1 rounded-xl text-sm font-extrabold">
                    {pendingOrders}
                  </span>
                )}
              </Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10"
              >
                Log Out
              </button>
            </li>
          </>
        )}

        {/* Solo usuarios NO autenticados ven estos enlaces */}
        {!isAuth && (
          <>
            <li>
              <Link
                href="/register"
                className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10"
              >
                Register
              </Link>
            </li>
            <li>
              <button
                onClick={() => router.push("/login")}
                className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10"
              >
                Log In
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
