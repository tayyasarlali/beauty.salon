"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 bg-gradient-to-r from-purple-200 via-white to-pink-200 shadow-inner">
      <div className="container grid gap-8 mx-auto px-6 py-12 text-gray-700 md:grid-cols-3">
        
        {/* About */}
        <div>
          <h2 className="mb-4 text-xl font-bold text-primary">BeautySalon</h2>
          <p className="text-sm">
            Your trusted partner for premium beauty and wellness services.
            Relax, refresh, and rejuvenate with us.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-semibold text-lg">Quick Links</h3>
          <ul className="text-sm space-y-2">
            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link href="/services" className="hover:text-primary">Services</Link></li>
            <li><Link href="/shop" className="hover:text-primary">Shop</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="mb-4 font-semibold text-lg">Follow Us</h3>
          <div className="flex text-xl space-x-4">
            <a href="https://facebook.com" target="_blank" className="hover:text-primary">📘</a>
            <a href="https://instagram.com" target="_blank" className="hover:text-primary">📸</a>
            <a href="https://twitter.com" target="_blank" className="hover:text-primary">🐦</a>
          </div>
        </div>
      </div>

      <div className="py-4 text-center text-sm text-gray-600 border-t border-gray-300">
        © {new Date().getFullYear()} BeautySalon. All rights reserved.
      </div>
    </footer>
  );
}
