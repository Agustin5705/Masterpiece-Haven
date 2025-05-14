"use client";
import { useState } from "react";

import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Todos los campos son obligatorios");
      return;
    }
    console.log("Submit exitoso");
  };

  return (
    <main className="p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold font-medieval text-snow mb-6">
        Log In
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-night p-6 rounded-lg shadow-lg w-[400px] flex flex-col gap-4"
      >
        {error && <p className="text-red-500">{error}</p>}
        {/* Email */}
        <label className="text-snow font-bold">Email</label>
        <input
          type="email"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:outline-none focus:ring-2 focus:ring-sky"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Contraseña */}
        <label className="text-snow font-bold">Password</label>
        <input
          type="password"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:outline-none focus:ring-2 focus:ring-sky"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Botón de login */}
        <button
          type="submit"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 transition-transform duration-300 active:scale-95"
        >
          Log In
        </button>
        <label className="text-snow font-bold">
          Don&apos;t have a user yet? Register now
        </label>
        <Link
          href="/register"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 transition-transform duration-300 active:scale-95 text-center block"
        >
          Register
        </Link>
      </form>
    </main>
  );
}
