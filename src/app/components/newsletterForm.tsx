"use client";
import { useState } from "react";


export default function NewsletterForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(`Subscribed with ${email}`);
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex space-x-2">
      <input
        type="email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="px-2 py-1 w-full border rounded"
      />
      <button type="submit" className="px-3 py-1 text-white bg-black rounded">
        Subscribe
      </button>
    </form>
  );
}
