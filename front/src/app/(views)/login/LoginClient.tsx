"use client";
import { useLoginForm } from "./useLoginForm";
import Link from "next/link";

export default function LoginClient() {
  const {
    email,
    password,
    error,
    isCheckingAuth,
    setEmail,
    setPassword,
    handleSubmit,
  } = useLoginForm();

  if (isCheckingAuth) {
    return (
      <div className="h-screen flex justify-center items-center bg-oak">
        <p className="text-snow text-2xl font-medieval">Loading...</p>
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
