"use client";

import { useState } from "react";


export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(`Message sent from ${form.name} (${form.email})`);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        className="px-2 py-1 w-full border rounded"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="px-2 py-1 w-full border rounded"
        required
      />
      <textarea
        name="message"
        placeholder="Message"
        value={form.message}
        onChange={handleChange}
        className="px-2 py-1 w-full h-28 border rounded"
        required
      />
      <button type="submit" className="px-3 py-1 text-white bg-black rounded">
        Send
      </button>
    </form>
  );
}
