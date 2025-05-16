"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard"); // 🔹 Si el usuario ya está logueado, lo enviamos al dashboard
      return;
    }
    setIsCheckingAuth(false); // 🔹 Permitir renderizado si no está autenticado
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !address || !phone) {
      setError("Todos los campos son obligatorios.");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/users/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, address, phone }),
        }
      );

      if (!response.ok) {
        throw new Error("Error en el registro. Intenta nuevamente.");
      }

      const data = await response.json();
      console.log("Registro exitoso:", data);
      setName("");
      setEmail("");
      setPassword("");
      setAddress("");
      setPhone("");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Ocurrió un error desconocido.");
      }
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

  return (
    <main className="p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold font-medieval text-snow mb-6">
        Registration
      </h1>
      {error && <p className="text-red-500">{error}</p>}
      <form
        onSubmit={handleSubmit}
        className="bg-night p-6 rounded-lg shadow-lg w-[400px] flex flex-col gap-4"
      >
        <label className="text-snow font-bold">Name</label>
        <input
          type="text"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:ring-2 focus:ring-sky"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="text-snow font-bold">Email</label>
        <input
          type="email"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:ring-2 focus:ring-sky"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="text-snow font-bold">Password</label>
        <input
          type="password"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:ring-2 focus:ring-sky"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="text-snow font-bold">Address</label>
        <input
          type="text"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:ring-2 focus:ring-sky"
          placeholder="Enter your address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <label className="text-snow font-bold">Phone</label>
        <input
          type="tel"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:ring-2 focus:ring-sky"
          placeholder="Enter your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          type="submit"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 transition-transform duration-300 active:scale-95"
        >
          Register
        </button>
        <label className="text-snow font-bold">
          Already have a user? Log in now
        </label>
        <Link
          href="/login"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 transition-transform duration-300 active:scale-95 text-center block"
        >
          Log In
        </Link>
      </form>
    </main>
  );
}
