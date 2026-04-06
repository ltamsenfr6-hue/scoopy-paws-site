"use client";

import { useState } from "react";
import Link from "next/link";
import AddressChecker from "@/components/AddressChecker";
import PricingCalculator from "@/components/PricingCalculator";
import HowItWorks from "@/components/HowItWorks";
import TrustBadges from "@/components/TrustBadges";
import type { AddressResult } from "@/lib/types";

const businessRules = [
  "Service runs Monday–Thursday",
  "Billing every Monday",
  "$15 charge if yard is inaccessible on service day",
  "Weather delays possible — we'll notify you",
  "Holidays shift service by one day",
  "Excessive buildup may incur a one-time cleanup fee",
];

export default function HomePage() {
  const [addressResult, setAddressResult] = useState<AddressResult | null>(null);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue to-brand-green py-24 px-4 text-center text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-10 pointer-events-none select-none flex flex-wrap overflow-hidden"
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <span key={i} className="p-4 text-6xl leading-none">🐾</span>
          ))}
        </div>

        <div className="relative max-w-3xl mx-auto">
          <h1 className="font-display text-4xl sm:text-6xl mb-4 leading-tight">
            We Take the Crap Out of Pet Care
          </h1>
          <p className="font-body text-lg sm:text-xl opacity-90 mb-8">
            Professional weekly yard cleanup for dog owners in the Downriver
            Detroit area.
          </p>
          <a
            href="#address-checker"
            className="inline-block bg-white text-brand-blue font-body font-bold px-8 py-3 rounded-full shadow hover:shadow-md transition-shadow text-lg"
          >
            Get My Price
          </a>
        </div>
      </section>

      {/* ── Address Checker ── */}
      <section id="address-checker" className="bg-white py-14 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl text-brand-dark text-center mb-2">
            Check Your Service Area
          </h2>
          <p className="font-body text-brand-gray text-center mb-8">
            Enter your address to see if we cover your neighborhood.
          </p>
          <AddressChecker onSuccess={(result) => setAddressResult(result)} />
        </div>
      </section>

      {/* ── Pricing Preview (revealed after valid address) ── */}
      {addressResult && (
        <section className="bg-brand-off-white py-14 px-4">
          <div className="max-w-3xl mx-auto">
            <PricingCalculator address={addressResult} />
          </div>
        </section>
      )}

      {/* ── How It Works ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl text-brand-dark text-center mb-10">
            How It Works
          </h2>
          <HowItWorks />
        </div>
      </section>

      {/* ── Trust Section ── */}
      <section className="bg-brand-off-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl text-brand-dark text-center mb-8">
            Why Scoopy Paws?
          </h2>
          <TrustBadges />
        </div>
      </section>

      {/* ── Business Rules ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl text-brand-dark text-center mb-8">
            Good to Know
          </h2>
          <ul className="divide-y divide-gray-100 rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            {businessRules.map((rule) => (
              <li
                key={rule}
                className="flex items-center gap-3 px-5 py-4 font-body text-brand-dark bg-white"
              >
                <span className="text-brand-blue text-lg">🐾</span>
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Referral Banner ── */}
      <section className="bg-brand-blue py-10 px-4 text-center text-white">
        <p className="font-display text-2xl sm:text-3xl">
          Refer a friend and get{" "}
          <span className="text-yellow-300">$10 off</span> your next service
        </p>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-brand-off-white py-20 px-4 text-center">
        <h2 className="font-display text-4xl text-brand-dark mb-4">
          Ready to reclaim your yard?
        </h2>
        <p className="font-body text-brand-gray mb-8">
          Starting at $20/week. No contracts. Cancel anytime.
        </p>
        <Link
          href="/signup"
          className="inline-block bg-brand-green hover:bg-brand-green-dark text-white font-body font-bold px-10 py-4 rounded-full text-lg transition-colors shadow"
        >
          Get Started
        </Link>
      </section>
    </>
  );
}
