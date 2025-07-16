"use client";
import { useRegisterForm } from "./useRegisterForm";
import Link from "next/link";

export default function RegisterClient() {
  const {
    name,
    email,
    password,
    address,
    phone,
    error,
    confirmation,
    isCheckingAuth,
    setName,
    setEmail,
    setPassword,
    setAddress,
    setPhone,
    handleSubmit,
  } = useRegisterForm();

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
        {/* Inputs */}
        <label className="text-snow font-bold">Name</label>
        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 rounded bg-deepBlack text-snow border border-snow"
        />
        <label className="text-snow font-bold">Email</label>
        <input
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 rounded bg-deepBlack text-snow border border-snow"
        />
        <label className="text-snow font-bold">Password</label>
        <input
          placeholder="Enter your password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 rounded bg-deepBlack text-snow border border-snow"
        />
        <label className="text-snow font-bold">Address</label>
        <input
          placeholder="Enter your address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="p-2 rounded bg-deepBlack text-snow border border-snow"
        />
        <label className="text-snow font-bold">Phone</label>
        <input
          placeholder="Enter your phone number"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="p-2 rounded bg-deepBlack text-snow border border-snow"
        />
        {/* Buttons */}
        <button
          type="submit"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4"
        >
          Register
        </button>
        <label className="text-snow font-bold">
          Already have a user? Log in now
        </label>
        <Link
          href="/login"
          className="bg-oak text-snow font-bold py-2 px-4 rounded-lg mt-4 text-center"
        >
          Log In
        </Link>
      </form>
    </main>
  );
}
