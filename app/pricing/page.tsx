import Link from "next/link";
import TrustBadges from "@/components/TrustBadges";
import { PRICING } from "@/lib/pricing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Weekly Dog Poop Cleanup Starting at $20 | Scoopy Paws",
  description:
    "Simple weekly pricing based on dog count. No contracts, cancel anytime. Starting at $20/week.",
};

const faqs = [
  {
    q: "What if my dog count changes?",
    a: "Just contact us and we'll update your plan. Price adjusts at the next billing cycle.",
  },
  {
    q: "Is there a contract?",
    a: "Nope. Cancel anytime with no penalty.",
  },
  {
    q: "What if my yard has excessive buildup?",
    a: "A one-time cleanup fee may apply for first visits with significant accumulation. We'll let you know upfront.",
  },
  {
    q: "What about bad weather?",
    a: "We'll notify you of any weather delays and reschedule within the same week when possible.",
  },
];

export default function PricingPage() {
  return (
    <div className="bg-brand-off-white min-h-screen">
      {/* Header */}
      <section className="bg-white py-14 px-4 text-center border-b border-gray-100">
        <h1 className="font-display text-4xl sm:text-5xl text-brand-dark mb-3">
          Simple, honest pricing
        </h1>
        <p className="font-body text-brand-gray text-lg">
          Based on dog count. Billed every Monday via card on file.
        </p>
      </section>

      {/* Pricing table */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {Object.entries(PRICING).map(([count, price]) => (
              <div
                key={count}
                className="bg-white rounded-2xl shadow-sm p-6 text-center border-2 border-transparent hover:border-brand-blue transition-colors"
              >
                <div className="font-display text-3xl mb-2">{"🐶".repeat(Number(count))}</div>
                <div className="font-display text-2xl text-brand-dark mb-1">
                  {count} {Number(count) === 1 ? "dog" : "dogs"}
                </div>
                <div className="font-display text-4xl text-brand-blue mb-1">${price}</div>
                <div className="font-body text-brand-gray text-sm">/week</div>
              </div>
            ))}
          </div>

          {/* 5+ dogs callout */}
          <div className="bg-brand-blue-light rounded-2xl p-6 text-center mb-8">
            <p className="font-display text-xl text-brand-blue mb-2">5 or more dogs?</p>
            <p className="font-body text-brand-gray text-sm mb-4">
              We handle large packs too — just needs a custom quote.
            </p>
            <Link
              href="/out-of-area?reason=large-pack"
              className="inline-block bg-brand-blue hover:bg-brand-blue-dark text-white font-body font-bold px-6 py-2.5 rounded-full transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          <p className="text-center font-body text-brand-gray text-sm mb-12">
            Billed weekly every Monday via card on file · No contracts · Cancel anytime
          </p>

          {/* Trust badges */}
          <h2 className="font-display text-2xl text-brand-dark text-center mb-6">
            What&apos;s included
          </h2>
          <TrustBadges />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl text-brand-dark text-center mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-brand-off-white rounded-2xl p-5">
                <h3 className="font-display text-lg text-brand-dark mb-2">{faq.q}</h3>
                <p className="font-body text-brand-gray text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-off-white py-16 px-4 text-center">
        <h2 className="font-display text-3xl text-brand-dark mb-4">
          Ready to get started?
        </h2>
        <Link
          href="/signup"
          className="inline-block bg-brand-green hover:bg-brand-green-dark text-white font-body font-bold px-10 py-4 rounded-full text-lg transition-colors"
        >
          Start My Service
        </Link>
      </section>
    </div>
  );
}
