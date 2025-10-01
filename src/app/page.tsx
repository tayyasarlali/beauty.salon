"use client";

import Link from "next/link";




import ServiceCard from "./components/serviceCard";
import { services, products, reviews } from "./lib/data";
import ProductCard from "./components/productCard";
import TestimonialCard from "./components/testimonialCard";

export default function Home() {
  return (
    <div className="space-y-32">

      {/* Hero Section */}
      <section className="overflow-hidden relative flex items-center justify-center h-[80vh] text-center bg-gradient-to-r from-pink-200 via-purple-200 to-pink-300 rounded-3xl shadow-xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="z-10 relative max-w-3xl space-y-6">
          <h1 className="text-6xl font-serif font-bold text-white drop-shadow-xl md:text-7xl">
            Beauty <span className="text-yellow-200">Salon</span>
          </h1>
          <p className="text-lg text-white/90 md:text-xl">
            Discover premium beauty & wellness services designed to make you shine ✨
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Link
              href="/services"
              className="px-6 py-3 text-white bg-pink-600 rounded-lg shadow-lg hover:bg-pink-700 transition transform hover:scale-105"
            >
              Explore Services
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 text-pink-600 bg-white rounded-lg shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-6 space-y-6">
        <h2 className="text-4xl font-bold text-gray-800 text-center">
          About <span className="text-pink-600">Us</span>
        </h2>
        <div className="items-center gap-10 md:flex">
          <div className="flex items-center justify-center h-64 bg-gray-100 rounded-2xl shadow-lg md:w-1/2">
            Image Placeholder
          </div>
          <div className="mt-6 w-1/2 space-y-4 md:mt-0">
            <p className="text-gray-600 text-lg">
              Tayyasar Lali — Daughter of Ahmad Sher Lali. We provide premium beauty services with a personal touch.
            </p>
            <Link
              href="/about"
              className="inline-block px-6 py-3 text-white bg-pink-600 rounded-lg shadow hover:shadow-lg transition"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-6 space-y-6">
        <h2 className="text-4xl font-bold text-gray-800 text-center">
          Our <span className="text-pink-600">Services</span>
        </h2>
        <div className="grid gap-8 mt-6 md:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-6 space-y-6">
        <h2 className="text-4xl font-bold text-gray-800 text-center">
          Featured <span className="text-pink-600">Products</span>
        </h2>
        <div className="grid gap-8 mt-6 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-6 py-16 bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl shadow-inner space-y-6">
        <h2 className="text-4xl font-bold text-gray-800 text-center">
          What Clients <span className="text-pink-600">Say</span>
        </h2>
        <div className="grid gap-8 mt-8 md:grid-cols-2">
          {reviews.map((r) => (
            <TestimonialCard key={r.id} name={r.name} text={r.text} />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-6 py-16 text-center text-white bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl shadow-2xl">
        <h2 className="mb-4 text-4xl font-bold">
          Book Your Appointment Today ✨
        </h2>
        <p className="mb-6 text-lg text-white/90">
          Pamper yourself with our premium beauty & wellness services.
        </p>
        <Link
          href="/contact"
          className="px-8 py-4 text-pink-600 font-semibold bg-white rounded-xl shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
        >
          Book Now
        </Link>
      </section>
    </div>
  );
}
