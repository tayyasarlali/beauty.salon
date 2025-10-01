"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="z-50 fixed top-0 left-0 w-full bg-gradient-to-r from-pink-200 via-white to-purple-200 shadow-lg">
      <div className="container flex justify-between items-center mx-auto px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-primary font-serif tracking-wide drop-shadow-soft">
          BeautySalon
        </Link>

        {/* Desktop Menu */}
        <div className="hidden font-medium text-gray-800 space-x-8 md:flex">
          <Link href="/" className="hover:text-primary transition">Home</Link>
          <Link href="/about" className="hover:text-primary transition">About</Link>
          <Link href="/services" className="hover:text-primary transition">Services</Link>
          <Link href="/shop" className="hover:text-primary transition">Shop</Link>
          <Link href="/contact" className="hover:text-primary transition">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="flex flex-col space-y-1 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="px-6 py-4 bg-white shadow-inner space-y-4 md:hidden">
          <Link href="/" className="block hover:text-primary">Home</Link>
          <Link href="/about" className="block hover:text-primary">About</Link>
          <Link href="/services" className="block hover:text-primary">Services</Link>
          <Link href="/shop" className="block hover:text-primary">Shop</Link>
          <Link href="/contact" className="block hover:text-primary">Contact</Link>
        </div>
      )}
    </nav>
  );
}
