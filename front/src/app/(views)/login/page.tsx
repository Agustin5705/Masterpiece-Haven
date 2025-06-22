"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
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

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/users/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      if (!response.ok) {
        throw new Error("Invalid login credentials.");
      }

      const data = await response.json();

      localStorage.removeItem("token");
      localStorage.setItem("token", data.token.trim());
      localStorage.removeItem("userId");
      localStorage.setItem("userId", data.user.id.toString());

      window.location.reload();
      router.push("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Unknown error occurred.");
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
        🗝️ Log In 🗝️
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-night p-6 rounded-lg shadow-lg w-[400px] flex flex-col gap-4"
      >
        {error && <p className="text-red-500">{error}</p>}{" "}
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
        <button
          type="submit"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 transition-transform active:scale-95"
        >
          Log In
        </button>
        <label className="text-snow font-bold">
          Don&apos;t have a user yet? Register now
        </label>
        <Link
          href="/register"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 transition-transform active:scale-95 text-center block"
        >
          Register
        </Link>
      </form>
    </main>
  );
}
