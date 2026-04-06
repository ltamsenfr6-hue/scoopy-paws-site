import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-display text-xl text-brand-blue">
              🐾 Scoopy Paws
            </p>
            <p className="text-brand-gray text-sm mt-1 font-body">
              Professional dog waste removal — Downriver Detroit
            </p>
          </div>

          {/* Links */}
          <ul className="flex flex-wrap justify-center gap-6 text-sm font-body text-gray-300">
            <li>
              <Link href="/pricing" className="hover:text-white transition-colors">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/how-it-works" className="hover:text-white transition-colors">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="/service-area" className="hover:text-white transition-colors">
                Service Area
              </Link>
            </li>
            <li>
              <Link href="/signup" className="hover:text-white transition-colors">
                Get Started
              </Link>
            </li>
          </ul>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-xs text-brand-gray font-body">
          © {new Date().getFullYear()} Scoopy Paws. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
