"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

function WrenchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = scrolled
    ? "text-sm font-medium text-text-muted-inv hover:text-white transition-colors duration-150"
    : "text-sm font-medium text-text-body hover:text-copper transition-colors duration-150";

  return (
    <header
      role="banner"
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-navy border-border-dark shadow-md"
          : "bg-white border-border"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-copper">
            <WrenchIcon />
          </span>
          <span
            className={`font-display font-bold text-xl transition-colors duration-300 ${
              scrolled ? "text-white" : "text-navy"
            }`}
          >
            ELCO Plumbing
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          <Link href="#services" className={navLinkClass}>Services</Link>
          <Link href="#areas" className={navLinkClass}>Service Areas</Link>
          <Link href="#faq" className={navLinkClass}>FAQ</Link>
          <Link href="#get-quote" className={navLinkClass}>Free Quote</Link>
          <a
            href="tel:+16787721218"
            className="bg-copper hover:bg-copper-hover text-white font-bold px-4 py-2 rounded-lg text-sm transition-colors min-h-[44px] flex items-center"
            aria-label="Call ELCO Plumbing at (678) 772-1218"
          >
            (678) 772-1218
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded transition-colors ${
            scrolled ? "text-white hover:text-amber" : "text-navy hover:text-copper"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="md:hidden bg-navy text-white px-4 pb-4"
      >
        <Link
          href="#services"
          className="block py-3 border-b border-border-dark text-text-inverse hover:text-white transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          Services
        </Link>
        <Link
          href="#areas"
          className="block py-3 border-b border-border-dark text-text-inverse hover:text-white transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          Service Areas
        </Link>
        <Link
          href="#faq"
          className="block py-3 border-b border-border-dark text-text-inverse hover:text-white transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          FAQ
        </Link>
        <Link
          href="#get-quote"
          className="block py-3 border-b border-border-dark text-text-inverse hover:text-white transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          Free Quote
        </Link>
        <a
          href="tel:+16787721218"
          className="mt-4 w-full flex items-center justify-center bg-copper hover:bg-copper-hover text-white font-display font-bold h-12 rounded-lg transition-colors"
          aria-label="Call ELCO Plumbing at (678) 772-1218"
        >
          Call: (678) 772-1218
        </a>
      </div>
    </header>
  );
}
