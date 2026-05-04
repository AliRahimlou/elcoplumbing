"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-900">ELCO Plumbing</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="#services" className="hover:text-blue-600 transition-colors">Services</Link>
          <Link href="#areas" className="hover:text-blue-600 transition-colors">Service Areas</Link>
          <Link href="#faq" className="hover:text-blue-600 transition-colors">FAQ</Link>
          <Link href="#get-quote" className="hover:text-blue-600 transition-colors">Free Quote</Link>
          <a
            href="tel:+16787721218"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            (678) 772-1218
          </a>
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
          <Link href="#services" className="block text-gray-700 hover:text-blue-600" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link href="#areas" className="block text-gray-700 hover:text-blue-600" onClick={() => setMenuOpen(false)}>Service Areas</Link>
          <Link href="#faq" className="block text-gray-700 hover:text-blue-600" onClick={() => setMenuOpen(false)}>FAQ</Link>
          <Link href="#get-quote" className="block text-gray-700 hover:text-blue-600" onClick={() => setMenuOpen(false)}>Free Quote</Link>
          <a
            href="tel:+16787721218"
            className="block bg-blue-600 text-white text-center px-4 py-2 rounded-lg"
          >
            Call: (678) 772-1218
          </a>
        </div>
      )}
    </header>
  );
}
