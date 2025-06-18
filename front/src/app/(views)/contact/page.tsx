"use client";

import { useState } from "react";

export default function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [confirmation, setConfirmation] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmation(true);
    setName("");
    setEmail("");
    setMessage("");

    // 🔹 Ocultar mensaje después de 3 segundos
    setTimeout(() => setConfirmation(false), 3000);
  };
  return (
    <main className="m-3 p-8 rounded-lg font-medieval bg-gradient-to-t from-sky/70 to-sky/40 shadow-xl shadow-snow/30 min-h-[calc(60vh)]">
      <h1 className="m-2 font-bold flex justify-center text-2xl">Contact Us</h1>
      <section className="m-4 text-center">
        <p className="text-lg">📜 Email: support@masterpiecehaven.com</p>
        <p className="text-lg">🕊️ WhatsApp: +1 123-456-7890</p>
      </section>

      <section className="m-4 text-center">
        <h2 className="text-xl font-semibold">🔮 Send Us a Message 🔮</h2>
        <form className="flex flex-col items-center" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="m-2 p-2 rounded-lg bg-gray-800 text-white w-2/3"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="m-2 p-2 rounded-lg bg-gray-800 text-white w-2/3"
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="m-2 p-2 rounded-lg bg-gray-800 text-white w-2/3 h-32"
          />
          <button
            type="submit"
            className="mt-4 px-6 py-2 bg-oak text-snow rounded-lg shadow-md"
          >
            Send
          </button>
        </form>

        {/* 🔹 Mensaje de confirmación */}
        {confirmation && (
          <p className="mt-4 text-green-400 text-lg">
            ✅ Your message has been sent successfully!
          </p>
        )}
      </section>
    </main>
  );
}
