"use client";

import { useSearchParams } from "next/navigation";
import BookingFlow from "@/components/BookingFlow";

export default function SignupClient() {
  const params = useSearchParams();

  const address = params.get("address") ?? undefined;
  const addressDisplay = params.get("addressDisplay") ?? address;
  const dogsParam = params.get("dogs");
  const dogs = dogsParam ? parseInt(dogsParam, 10) : undefined;

  return (
    <section className="min-h-screen bg-brand-off-white py-8">
      <div className="max-w-xl mx-auto px-4 mb-6 text-center">
        <h1 className="font-display text-3xl text-brand-dark">Start Your Service</h1>
        <p className="font-body text-brand-gray mt-2 text-sm">
          Takes less than 3 minutes. No contracts.
        </p>
      </div>
      <BookingFlow
        initialAddress={address}
        initialAddressDisplay={addressDisplay}
        initialDogs={dogs && dogs >= 1 && dogs <= 4 ? dogs : undefined}
      />
    </section>
  );
}
