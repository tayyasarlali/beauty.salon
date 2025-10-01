import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BeautySalon",
  description: "Premium Beauty & Wellness Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-gray-800 bg-gray-50">
        {/* Navbar */}
        <header className="z-50 sticky top-0 bg-white shadow-md">
          <div className="container flex justify-between items-center mx-auto px-6 py-4">
            {/* Logo */}
            <Link href="/" className="text-2xl font-serif font-bold text-primary">
              BeautySalon
            </Link>

            {/* Menu */}
            <nav className="hidden space-x-6 md:flex">
              <Link href="/" className="hover:text-primary transition">Home</Link>
              <Link href="/about" className="hover:text-primary transition">About</Link>
              <Link href="/services" className="hover:text-primary transition">Services</Link>
              <Link href="/shop" className="hover:text-primary transition">Shop</Link>
              <Link href="/contact" className="hover:text-primary transition">Contact</Link>
            </nav>

            {/* Button */}
            <Link
              href="/contact"
              className="hidden px-4 py-2 text-white bg-primary rounded-lg shadow hover:shadow-lg transition md:inline-block"
            >
              Book Now
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="container mx-auto px-6 py-12">{children}</main>

        {/* Footer */}
        <footer className="py-12 mt-20 text-gray-300 bg-gray-900">
          <div className="container grid gap-8 mx-auto px-6 md:grid-cols-3">
            {/* About */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-white">BeautySalon</h3>
              <p className="text-gray-400">
                Pamper yourself with premium beauty & wellness services.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:text-primary">About</Link></li>
                <li><Link href="/services" className="hover:text-primary">Services</Link></li>
                <li><Link href="/shop" className="hover:text-primary">Shop</Link></li>
                <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-white">Newsletter</h3>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2 w-full text-gray-900 rounded-lg"
                />
                <button
                  type="submit"
                  className="px-4 py-2 w-full text-white bg-primary rounded-lg shadow hover:shadow-lg transition"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="mt-8 pt-6 text-center text-gray-500 border-t border-gray-700">
            © {new Date().getFullYear()} BeautySalon. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
