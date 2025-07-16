"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "./authService";

const phoneRegex = /^[0-9]{9,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useRegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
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

    const result = await registerUser({
      name,
      email,
      password,
      address,
      phone,
    });

    if (!result.success) {
      setError(result.message ?? "Unknown registration error.");
      return;
    }

    setName("");
    setEmail("");
    setPassword("");
    setAddress("");
    setPhone("");
    setConfirmation(true);
    setTimeout(() => setConfirmation(false), 3000);
  }

  return {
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
  };
}
