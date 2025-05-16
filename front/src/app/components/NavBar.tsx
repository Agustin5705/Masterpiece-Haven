"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);

  // 🔹 Comprobar autenticación solo después de que el componente se monta
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token); // 🔹 Convierte a booleano
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuth(false); // 🔹 Actualizar estado inmediatamente después de eliminar el token
    router.push("/login");
  };

  return (
    <nav className="relative w-full h-16 overflow-hidden border-b-2">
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
            className="text-snow font-medieval bg-oak p-1 rounded shadow animate-glowEffect"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/products"
            className="text-snow font-medieval bg-oak p-1 rounded shadow animate-glowEffect"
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
                className="text-snow font-medieval bg-oak p-1 rounded shadow animate-glowEffect"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="text-snow font-medieval bg-oak p-1 rounded shadow animate-glowEffect"
              >
                Cart
              </Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="text-snow font-medieval bg-oak p-1 rounded shadow animate-glowEffect"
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
                className="text-snow font-medieval bg-oak p-1 rounded shadow animate-glowEffect"
              >
                Register
              </Link>
            </li>
            <li>
              <button
                onClick={() => router.push("/login")}
                className="text-snow font-medieval bg-oak p-1 rounded shadow animate-glowEffect"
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
