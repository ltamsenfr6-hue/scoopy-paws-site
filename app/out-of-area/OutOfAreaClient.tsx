"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

type Reason = "out-of-area" | "large-pack";

export default function OutOfAreaClient() {
  const params = useSearchParams();
  const reason: Reason = params.get("reason") === "large-pack" ? "large-pack" : "out-of-area";

  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function set(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, type: "service-request", reason }),
    });
    setSubmitting(false);
    setSubmitted(true);
  }

  const isLargePack = reason === "large-pack";

  return (
    <section className="min-h-screen bg-brand-off-white flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full">
        {submitted ? (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="text-5xl mb-4">🐾</div>
            <h1 className="font-display text-3xl text-brand-dark mb-3">Got it!</h1>
            <p className="font-body text-brand-gray mb-6">
              We&apos;ll reach out as soon as we expand to your area.
            </p>
            <Link
              href="/"
              className="inline-block bg-brand-blue hover:bg-brand-blue-dark text-white font-body font-bold px-8 py-3 rounded-full transition-colors"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="text-4xl mb-3 text-center">
              {isLargePack ? "🐶🐶🐶🐶🐶" : "📍"}
            </div>
            <h1 className="font-display text-3xl text-brand-dark text-center mb-2">
              {isLargePack ? "Big pack? Let's talk." : "Just outside our zone — for now."}
            </h1>
            <p className="font-body text-brand-gray text-center text-sm mb-8">
              {isLargePack
                ? "Five or more dogs is a custom quote. Drop your info and we'll be in touch."
                : "Looks like you're just outside our current zone — but we're growing! Leave your info and we'll notify you when we reach you."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  Phone <span className="text-brand-gray font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  Message <span className="text-brand-gray font-normal">(optional)</span>
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  rows={3}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors resize-none"
                />
              </div>
              <input type="hidden" value={reason} readOnly />
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-brand-green hover:bg-brand-green-dark disabled:opacity-50 text-white font-body font-bold py-3 rounded-full transition-colors mt-2"
              >
                {submitting ? "Sending…" : "Send Request"}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
