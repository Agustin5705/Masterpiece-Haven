"use client";

import { useState } from "react";

export function useContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name || !email || !message) {
      setError("Please complete all fields before submitting.");
      setTimeout(() => setError(""), 3000);
      return;
    }

    setConfirmation(true);
    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => setConfirmation(false), 3000);
  }

  return {
    name,
    email,
    message,
    confirmation,
    error,
    setName,
    setEmail,
    setMessage,
    handleSubmit,
  };
}
