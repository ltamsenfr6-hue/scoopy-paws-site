import { Suspense } from "react";
import AddressCheckerWrapper from "./AddressCheckerWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Area | Dog Waste Removal Near Taylor, MI | Scoopy Paws",
  description:
    "Scoopy Paws serves Downriver Detroit and surrounding communities. Check if we cover your address.",
};

const cities = [
  { name: "Taylor", slug: "taylor" },
  { name: "Wyandotte", slug: "wyandotte" },
  { name: "Lincoln Park", slug: "lincoln-park" },
  { name: "Southgate", slug: "southgate" },
  { name: "Allen Park", slug: "allen-park" },
  { name: "Riverview", slug: "riverview" },
  { name: "Trenton", slug: "trenton" },
  { name: "Woodhaven", slug: "woodhaven" },
  { name: "Brownstown Township", slug: "brownstown-township" },
  { name: "Gibraltar", slug: "gibraltar" },
  { name: "Flat Rock", slug: "flat-rock" },
  { name: "Rockwood", slug: "rockwood" },
  { name: "Romulus", slug: "romulus" },
  { name: "Belleville", slug: "belleville" },
  { name: "Westland", slug: "westland" },
  { name: "Inkster", slug: "inkster" },
  { name: "Garden City", slug: "garden-city" },
  { name: "Dearborn Heights", slug: "dearborn-heights" },
  { name: "Dearborn", slug: "dearborn" },
  { name: "Detroit (South)", slug: "detroit-south" },
  { name: "Melvindale", slug: "melvindale" },
  { name: "Ecorse", slug: "ecorse" },
  { name: "River Rouge", slug: "river-rouge" },
  { name: "Grosse Ile", slug: "grosse-ile" },
  { name: "Monroe", slug: "monroe" },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Scoopy Paws",
  description: "Professional dog waste removal serving Downriver Detroit and surrounding communities.",
  areaServed: cities.map((c) => ({ "@type": "City", name: `${c.name}, MI` })),
  priceRange: "$20–$32/week",
  serviceArea: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 42.2403,
      longitude: -83.2697,
    },
    geoRadius: "24140",
  },
};

export default function ServiceAreaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="bg-brand-off-white min-h-screen">
        {/* Header */}
        <section className="bg-white py-14 px-4 text-center border-b border-gray-100">
          <h1 className="font-display text-4xl sm:text-5xl text-brand-dark mb-3">
            Dog Waste Removal Services in Downriver Detroit
          </h1>
          <p className="font-body text-brand-gray text-lg">
            We serve a 15-mile radius centered in Taylor, MI. Check your address below.
          </p>
        </section>

        {/* Address checker */}
        <section className="bg-white py-10 px-4 border-b border-gray-100">
          <div className="max-w-2xl mx-auto">
            <Suspense fallback={null}>
              <AddressCheckerWrapper />
            </Suspense>
          </div>
        </section>

        {/* Cities */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl text-brand-dark text-center mb-10">
              Communities we serve
            </h2>
            <div className="space-y-6">
              {cities.map((city) => (
                <article key={city.slug} className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="font-display text-2xl text-brand-dark mb-2">
                    {city.name}, MI
                  </h2>
                  <p className="font-body text-brand-gray">
                    Serving {city.name}, MI — weekly dog waste removal starting at $20/week.
                    Reliable, professional cleanup for Downriver dog owners with no contracts required.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
