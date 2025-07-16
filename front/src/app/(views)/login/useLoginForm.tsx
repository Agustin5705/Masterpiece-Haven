"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "./authService";

export function useLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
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

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    const result = await loginUser(email, password);
    if (result.success) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("userId", result.userId.toString());
      window.location.reload();
      router.push("/dashboard");
    } else {
      setError(result.message || "Unknown login error.");
    }
  }

  return {
    email,
    password,
    error,
    isCheckingAuth,
    setEmail,
    setPassword,
    handleSubmit,
  };
}
