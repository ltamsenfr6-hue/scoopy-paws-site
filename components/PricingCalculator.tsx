"use client";

import { useState } from "react";
import Link from "next/link";
import { PRICING, MAX_DOGS } from "@/lib/pricing";
import type { AddressResult } from "@/lib/types";

interface Props {
  address?: AddressResult;
}

export default function PricingCalculator({ address }: Props) {
  const [selected, setSelected] = useState<number>(1);

  const signupHref = address
    ? `/signup?address=${encodeURIComponent(address.address)}&addressDisplay=${encodeURIComponent(address.addressDisplay)}&dogs=${selected}`
    : `/signup?dogs=${selected}`;

  return (
    <div className="w-full">
      <h3 className="font-display text-2xl text-brand-dark mb-2">
        How many dogs?
      </h3>
      <p className="text-brand-gray font-body text-sm mb-6">
        Billed every Monday · Cancel anytime
      </p>

      {/* Dog count cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {Array.from({ length: MAX_DOGS }, (_, i) => i + 1).map((count) => (
          <button
            key={count}
            onClick={() => setSelected(count)}
            className={`rounded-2xl p-4 text-center border-2 transition-all shadow-sm cursor-pointer ${
              selected === count
                ? "border-brand-blue bg-brand-blue-light text-brand-blue"
                : "border-gray-200 bg-white text-brand-dark hover:border-brand-blue"
            }`}
          >
            <div className="font-display text-3xl mb-1">
              {"🐶".repeat(count)}
            </div>
            <div className="font-body font-bold text-lg">
              {count} {count === 1 ? "dog" : "dogs"}
            </div>
            <div className="font-body text-sm mt-1">
              ${PRICING[count]}/week
            </div>
          </button>
        ))}
      </div>

      {/* 5+ dogs note */}
      <p className="text-brand-gray text-sm font-body mb-6">
        5 or more dogs?{" "}
        <a
          href="/out-of-area?reason=large-pack"
          className="text-brand-blue underline hover:text-brand-blue-dark"
        >
          Let&apos;s talk.
        </a>
      </p>

      {/* Price display + CTA */}
      <div className="bg-brand-blue-light rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-display text-4xl text-brand-blue">
            ${PRICING[selected]}
          </span>
          <span className="font-body text-brand-gray ml-2">/week · billed every Monday</span>
        </div>
        <Link
          href={signupHref}
          className="bg-brand-green hover:bg-brand-green-dark text-white font-body font-bold px-8 py-3 rounded-full transition-colors whitespace-nowrap"
        >
          Start My Service
        </Link>
      </div>
    </div>
  );
}
