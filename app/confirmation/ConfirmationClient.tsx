"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PRICING } from "@/lib/pricing";

export default function ConfirmationClient() {
  const params = useSearchParams();
  const firstName = params.get("firstName") ?? "there";
  const dogs = parseInt(params.get("dogs") ?? "1", 10);
  const address = params.get("address") ?? "";
  const bookingId = params.get("bookingId") ?? "";
  const price = PRICING[dogs] ?? 20;

  return (
    <section className="min-h-screen bg-brand-off-white flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm p-8 sm:p-12 text-center">
        <div className="text-6xl mb-4">🐾</div>
        <h1 className="font-display text-4xl text-brand-dark mb-3">
          You&apos;re on the list!
        </h1>
        <p className="font-body text-brand-gray mb-8">
          Hey {firstName}! We&apos;ll review your info, assign your route day, and
          confirm your start date shortly. Keep an eye on your inbox.
        </p>

        {/* Summary card */}
        <div className="bg-brand-off-white rounded-2xl p-5 mb-8 text-left font-body text-sm text-brand-dark space-y-2">
          <h2 className="font-display text-lg text-brand-dark mb-3">Your summary</h2>
          {address && (
            <p><span className="font-bold">Address:</span> {address}</p>
          )}
          <p>
            <span className="font-bold">Dogs:</span> {dogs} {dogs === 1 ? "dog" : "dogs"}
          </p>
          <p>
            <span className="font-bold">Weekly rate:</span> ${price}/week · billed every Monday
          </p>
          {bookingId && (
            <p className="text-xs text-brand-gray mt-2">Booking ID: {bookingId}</p>
          )}
        </div>

        <Link
          href="/"
          className="inline-block bg-brand-blue hover:bg-brand-blue-dark text-white font-body font-bold px-8 py-3 rounded-full transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
