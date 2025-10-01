"use client";

import Link from "next/link";

export default function About() {
  return (
    <div className="space-y-32">

      {/* Hero / Banner */}
      <section className="overflow-hidden relative flex items-center justify-center h-96 text-center bg-gradient-to-r from-pink-200 via-purple-200 to-pink-300 rounded-3xl shadow-xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <h1 className="z-10 relative text-5xl font-serif font-bold text-white drop-shadow-lg md:text-6xl">
          About <span className="text-yellow-200">Us</span>
        </h1>
      </section>

      {/* About Info Section */}
      <section className="container mx-auto px-6 space-y-6 md:flex items-center gap-10 space-y-0">
        <div className="flex items-center justify-center h-72 bg-gray-100 rounded-2xl shadow-lg md:w-1/2">
          Image Placeholder
        </div>
        <div className="space-y-4 md:w-1/2">
          <h2 className="text-4xl font-bold text-gray-800">
            Welcome to <span className="text-pink-600">BeautySalon</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Tayyasar Lali — Daughter of Ahmad Sher Lali. We provide premium beauty services with a personal touch. Our team ensures every client leaves feeling confident and refreshed.
          </p>
          <ul className="text-gray-600 list-disc list-inside space-y-2">
            <li>Hair, Nails, Lashes & Brows, Facials, Massage & Body</li>
            <li>Premium products and packages</li>
            <li>Special events & loyalty programs</li>
          </ul>
          <Link
            href="/services"
            className="inline-block mt-4 px-6 py-3 text-white bg-pink-600 rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            Explore Our Services
          </Link>
        </div>
      </section>

      {/* Mission / CTA Section */}
      <section className="container mx-auto px-6 py-16 text-center text-white bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl shadow-2xl">
        <h2 className="mb-4 text-4xl font-bold">
          Our Mission
        </h2>
        <p className="mb-6 text-lg">
          To provide personalized beauty experiences that make every client feel confident, beautiful, and valued.
        </p>
        <Link
          href="/contact"
          className="px-8 py-4 text-pink-600 font-semibold bg-white rounded-xl shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
        >
          Contact Us
        </Link>
      </section>

    </div>
  );
}
