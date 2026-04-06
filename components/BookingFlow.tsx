"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StepIndicator from "./StepIndicator";
import AddressChecker from "./AddressChecker";
import { PRICING } from "@/lib/pricing";
import type { BookingFormState, PreferredDay, AddressResult } from "@/lib/types";

const TOTAL_STEPS = 7;

interface Props {
  initialAddress?: string;
  initialAddressDisplay?: string;
  initialDogs?: number;
}

const emptyState: BookingFormState = {
  address: "",
  addressDisplay: "",
  dogs: 1,
  startDate: "",
  preferredDay: null,
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  yardNotes: "",
  cardPlaceholder: true,
  agreed: false,
};

export default function BookingFlow({ initialAddress, initialAddressDisplay, initialDogs }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<BookingFormState>({
    ...emptyState,
    address: initialAddress ?? "",
    addressDisplay: initialAddressDisplay ?? initialAddress ?? "",
    dogs: initialDogs ?? 1,
  });

  function set<K extends keyof BookingFormState>(key: K, value: BookingFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function canAdvance(): boolean {
    switch (step) {
      case 1: return form.address.trim().length > 0;
      case 2: return form.dogs >= 1 && form.dogs <= 4;
      case 3: return form.startDate.trim().length > 0;
      case 4: return (
        form.firstName.trim().length > 0 &&
        form.lastName.trim().length > 0 &&
        form.phone.trim().length > 0 &&
        form.email.trim().length > 0
      );
      case 5: return true; // yard notes optional
      case 6: return true; // card placeholder
      case 7: return form.agreed;
      default: return false;
    }
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "booking" }),
      });
      const data = await res.json();
      if (data.success) {
        router.push(
          `/confirmation?bookingId=${data.bookingId}&firstName=${encodeURIComponent(form.firstName)}&dogs=${form.dogs}&address=${encodeURIComponent(form.addressDisplay)}`
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  const price = PRICING[form.dogs] ?? 0;

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <StepIndicator current={step} total={TOTAL_STEPS} />

      <div className="mt-8 bg-white rounded-2xl shadow-sm p-6 sm:p-8">

        {/* Step 1 — Address */}
        {step === 1 && (
          <div>
            <h2 className="font-display text-2xl text-brand-dark mb-2">Your address</h2>
            <p className="font-body text-brand-gray text-sm mb-6">
              We&apos;ll confirm you&apos;re in our service area.
            </p>
            <AddressChecker
              defaultValue={form.address}
              onSuccess={(result: AddressResult) => {
                set("address", result.address);
                set("addressDisplay", result.addressDisplay);
              }}
            />
          </div>
        )}

        {/* Step 2 — Dog count */}
        {step === 2 && (
          <div>
            <h2 className="font-display text-2xl text-brand-dark mb-2">How many dogs?</h2>
            <p className="font-body text-brand-gray text-sm mb-6">
              Select 1–4. Five or more? We&apos;ll redirect you to a quote.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[1, 2, 3, 4].map((count) => (
                <button
                  key={count}
                  onClick={() => set("dogs", count)}
                  className={`rounded-2xl p-4 text-center border-2 transition-all ${
                    form.dogs === count
                      ? "border-brand-blue bg-brand-blue-light text-brand-blue"
                      : "border-gray-200 bg-white text-brand-dark hover:border-brand-blue"
                  }`}
                >
                  <div className="font-display text-2xl mb-1">{"🐶".repeat(count)}</div>
                  <div className="font-body font-bold">{count} {count === 1 ? "dog" : "dogs"}</div>
                  <div className="font-body text-sm">${PRICING[count]}/week</div>
                </button>
              ))}
            </div>
            <a
              href="/out-of-area?reason=large-pack"
              className="block text-center text-sm text-brand-blue underline font-body"
            >
              5 or more dogs? Let&apos;s talk →
            </a>
          </div>
        )}

        {/* Step 3 — Start date + preferred day */}
        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl text-brand-dark mb-2">When should we start?</h2>
            <p className="font-body text-brand-gray text-sm mb-6">
              Pick a requested start date. We&apos;ll confirm your route day.
            </p>
            <div className="mb-5">
              <label className="block font-body font-bold text-brand-dark mb-2">
                Requested start date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={form.startDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => set("startDate", e.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body text-brand-dark focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>
            <div>
              <label className="block font-body font-bold text-brand-dark mb-2">
                Preferred service day <span className="text-brand-gray font-normal">(optional)</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["monday", "tuesday", "wednesday", "thursday"] as PreferredDay[]).map((day) => (
                  <button
                    key={day}
                    onClick={() => set("preferredDay", form.preferredDay === day ? null : day)}
                    className={`rounded-2xl py-2.5 px-4 border-2 font-body capitalize transition-all ${
                      form.preferredDay === day
                        ? "border-brand-blue bg-brand-blue-light text-brand-blue font-bold"
                        : "border-gray-200 text-brand-dark hover:border-brand-blue"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4 — Contact info */}
        {step === 4 && (
          <div>
            <h2 className="font-display text-2xl text-brand-dark mb-2">Your contact info</h2>
            <p className="font-body text-brand-gray text-sm mb-6">
              We&apos;ll use this to confirm your service.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  First name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  Last name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                Phone <span className="text-red-500">*</span>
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
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>
          </div>
        )}

        {/* Step 5 — Yard notes */}
        {step === 5 && (
          <div>
            <h2 className="font-display text-2xl text-brand-dark mb-2">Yard access notes</h2>
            <p className="font-body text-brand-gray text-sm mb-6">
              Gate codes, dog door warnings, anything we should know.{" "}
              <span className="text-brand-gray">(Optional)</span>
            </p>
            <textarea
              value={form.yardNotes}
              onChange={(e) => set("yardNotes", e.target.value)}
              placeholder="e.g. Gate latch is tricky — lift and push. Side gate on the left."
              rows={5}
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body text-brand-dark focus:outline-none focus:border-brand-blue transition-colors resize-none"
            />
          </div>
        )}

        {/* Step 6 — Card on file (placeholder) */}
        {step === 6 && (
          <div>
            <h2 className="font-display text-2xl text-brand-dark mb-2">Card on file</h2>
            <p className="font-body text-brand-gray text-sm mb-1">
              Your card will be charged{" "}
              <span className="font-bold text-brand-blue">${price} every Monday</span> once service begins.
            </p>
            <p className="font-body text-xs text-brand-gray mb-6">
              🔒 Secure payment processing. No charges until your first service day.
            </p>
            <div className="mb-4">
              <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                Card number
              </label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body text-brand-dark focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  Expiry
                </label>
                <input
                  type="text"
                  placeholder="MM / YY"
                  maxLength={7}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body text-brand-dark focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
              <div>
                <label className="block font-body font-bold text-brand-dark mb-1.5 text-sm">
                  CVC
                </label>
                <input
                  type="text"
                  placeholder="123"
                  maxLength={4}
                  className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 font-body text-brand-dark focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
            </div>
            <div className="bg-brand-blue-light rounded-2xl px-4 py-3 text-sm font-body text-brand-blue">
              💳 Payment processing will be activated before your first service.
            </div>
          </div>
        )}

        {/* Step 7 — Agreement + submit */}
        {step === 7 && (
          <div>
            <h2 className="font-display text-2xl text-brand-dark mb-2">Almost done!</h2>
            <p className="font-body text-brand-gray text-sm mb-6">
              Review your agreement and submit.
            </p>

            {/* Summary */}
            <div className="bg-brand-off-white rounded-2xl p-4 mb-6 font-body text-sm text-brand-dark space-y-1">
              <p><span className="font-bold">Address:</span> {form.addressDisplay || form.address}</p>
              <p><span className="font-bold">Dogs:</span> {form.dogs}</p>
              <p><span className="font-bold">Weekly rate:</span> ${price}/week</p>
              <p><span className="font-bold">Start date:</span> {form.startDate}</p>
              {form.preferredDay && (
                <p><span className="font-bold">Preferred day:</span> {form.preferredDay}</p>
              )}
              <p><span className="font-bold">Name:</span> {form.firstName} {form.lastName}</p>
              <p><span className="font-bold">Email:</span> {form.email}</p>
              <p><span className="font-bold">Phone:</span> {form.phone}</p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.agreed}
                onChange={(e) => set("agreed", e.target.checked)}
                className="mt-1 w-5 h-5 accent-brand-blue rounded"
              />
              <span className="font-body text-sm text-brand-dark">
                I understand that service runs Monday–Thursday, billing occurs every Monday,
                and a $15 fee applies if my yard is inaccessible on my service day.
                I agree to secure my dogs during service.
              </span>
            </label>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="font-body text-brand-gray hover:text-brand-dark transition-colors"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {step < TOTAL_STEPS ? (
            <button
              onClick={() => canAdvance() && setStep((s) => s + 1)}
              disabled={!canAdvance()}
              className="bg-brand-blue hover:bg-brand-blue-dark disabled:opacity-40 disabled:cursor-not-allowed text-white font-body font-bold px-8 py-3 rounded-full transition-colors"
            >
              Continue →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canAdvance() || submitting}
              className="bg-brand-green hover:bg-brand-green-dark disabled:opacity-40 disabled:cursor-not-allowed text-white font-body font-bold px-8 py-3 rounded-full transition-colors"
            >
              {submitting ? "Submitting…" : "Start My Service 🐾"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
