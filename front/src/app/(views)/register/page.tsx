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
  const [confirmation, setConfirmation] = useState(false);
  const phoneRegex = /^[0-9]{9,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
      return;
    }
    setIsCheckingAuth(false);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !address || !phone) {
      setError(
        "All fields must be filled out before registration can be completed."
      );
      return;
    }
    if (password.length < 6) {
      setError("The password must be at least six characters long.");
      return;
    }
    if (!phoneRegex.test(phone)) {
      setError("Phone must contain 9 digits and only numbers.");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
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
        throw new Error(
          "An error ocurred during the register of the user, please try again."
        );
      }

      const data = await response.json();
      console.log("Register successful:", data);
      setName("");
      setEmail("");
      setPassword("");
      setAddress("");
      setPhone("");
      setConfirmation(true);
      setTimeout(() => setConfirmation(false), 3000);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unknown error occured.");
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
        📜 Registration 📜
      </h1>
      {error && <p className="text-red-500">{error}</p>}
      {confirmation && (
        <p className="text-green-400 font-semibold text-lg mb-4">
          Welcome to the realm of fantasy, traveler! Your account has been
          created.
        </p>
      )}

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
