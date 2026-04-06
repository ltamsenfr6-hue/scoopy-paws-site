"use client";

import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-2xl text-brand-blue font-bold tracking-tight"
        >
          🐾 Scoopy Paws
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 font-body font-700 text-brand-dark">
          <li>
            <Link
              href="/pricing"
              className="hover:text-brand-blue transition-colors"
            >
              Pricing
            </Link>
          </li>
          <li>
            <Link
              href="/how-it-works"
              className="hover:text-brand-blue transition-colors"
            >
              How It Works
            </Link>
          </li>
          <li>
            <Link
              href="/service-area"
              className="hover:text-brand-blue transition-colors"
            >
              Service Area
            </Link>
          </li>
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/signup"
            className="bg-brand-green hover:bg-brand-green-dark text-white font-body font-bold px-5 py-2 rounded-full transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-brand-dark"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
          <ul className="flex flex-col gap-4 pt-4 font-body font-bold text-brand-dark">
            <li>
              <Link
                href="/pricing"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-brand-blue transition-colors"
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/how-it-works"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-brand-blue transition-colors"
              >
                How It Works
              </Link>
            </li>
            <li>
              <Link
                href="/service-area"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-brand-blue transition-colors"
              >
                Service Area
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                onClick={() => setMenuOpen(false)}
                className="inline-block bg-brand-green hover:bg-brand-green-dark text-white px-5 py-2 rounded-full transition-colors"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
