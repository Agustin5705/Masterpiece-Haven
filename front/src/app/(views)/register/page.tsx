"use client";
import { useState } from "react";

import Link from "next/link";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password || !address || !phone) {
      setError("Todos los campos son obligatorios");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    console.log("Submit exitoso");
  };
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
        {/* Nombre */}
        <label className="text-snow font-bold">Name</label>
        <input
          type="text"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:outline-none focus:ring-2 focus:ring-sky"
          placeholder="Enter your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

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

        {/* Dirección */}
        <label className="text-snow font-bold">Address</label>
        <input
          type="text"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:outline-none focus:ring-2 focus:ring-sky"
          placeholder="Enter your address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        {/* Teléfono */}
        <label className="text-snow font-bold">Phone</label>
        <input
          type="tel"
          className="p-2 rounded bg-deepBlack text-snow border border-snow focus:outline-none focus:ring-2 focus:ring-sky"
          placeholder="Enter your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {/* Botón de registro */}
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
