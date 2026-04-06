import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works | Scoopy Paws Dog Waste Removal",
  description:
    "See how Scoopy Paws works — weekly yard cleanup, gate photos, and reliable service in Downriver Detroit.",
};

const steps = [
  {
    number: "1",
    title: "Enter your address",
    description:
      "We check your location against our service area (15-mile radius of Taylor, MI). Takes 10 seconds.",
  },
  {
    number: "2",
    title: "Pick your plan",
    description:
      "Choose based on how many dogs you have (1–4). No contracts — cancel anytime.",
  },
  {
    number: "3",
    title: "We handle the rest",
    description:
      "We assign you a route day, show up weekly, and clean your yard top to bottom. You get a gate photo after every visit.",
  },
];

const weeklyTimeline = [
  { day: "Monday", note: "Billing processes — your card on file is charged" },
  { day: "Mon–Thu", note: "Your assigned route day — we come, we scoop, we go" },
  { day: "After visit", note: "Gate photo sent to confirm we were there" },
  { day: "Next Monday", note: "Repeat — clean yard, happy dogs, peace of mind" },
];

const rules = [
  { icon: "📅", text: "Service runs Monday–Thursday" },
  { icon: "💳", text: "Billing every Monday via card on file" },
  { icon: "🚪", text: "$15 charge if yard is inaccessible on service day" },
  { icon: "🌧️", text: "Weather delays possible — we'll notify you" },
  { icon: "🗓️", text: "Holidays shift service by one day" },
  { icon: "🧹", text: "Excessive buildup may incur a one-time cleanup fee" },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-brand-off-white min-h-screen">
      {/* Header */}
      <section className="bg-white py-14 px-4 text-center border-b border-gray-100">
        <h1 className="font-display text-4xl sm:text-5xl text-brand-dark mb-3">
          How Scoopy Paws works
        </h1>
        <p className="font-body text-brand-gray text-lg">
          From sign-up to spotless yard in three steps.
        </p>
      </section>

      {/* Steps */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-5"
            >
              <div className="w-12 h-12 rounded-full bg-brand-blue text-white font-display text-2xl flex items-center justify-center shrink-0">
                {step.number}
              </div>
              <div>
                <h2 className="font-display text-2xl text-brand-dark mb-1">{step.title}</h2>
                <p className="font-body text-brand-gray">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly cycle timeline */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl text-brand-dark text-center mb-8">
            Your weekly cycle
          </h2>
          <div className="relative pl-6 border-l-2 border-brand-blue space-y-6">
            {weeklyTimeline.map((item) => (
              <div key={item.day} className="relative">
                <div className="absolute -left-[1.65rem] w-4 h-4 rounded-full bg-brand-blue border-4 border-white" />
                <p className="font-display text-lg text-brand-dark">{item.day}</p>
                <p className="font-body text-brand-gray text-sm">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment sanitization + Gate photo callout */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-brand-blue-light rounded-2xl p-6">
            <div className="text-3xl mb-3">🧼</div>
            <h3 className="font-display text-xl text-brand-dark mb-2">
              Equipment sanitized every time
            </h3>
            <p className="font-body text-brand-gray text-sm">
              All tools are cleaned and disinfected between every home — so nothing gets tracked between yards.
            </p>
          </div>
          <div className="bg-brand-green-light rounded-2xl p-6">
            <div className="text-3xl mb-3">📸</div>
            <h3 className="font-display text-xl text-brand-dark mb-2">
              Gate photo after every visit
            </h3>
            <p className="font-body text-brand-gray text-sm">
              You&apos;ll receive a photo of your gate after we leave — so you always know we were there and it&apos;s secured.
            </p>
          </div>
        </div>
      </section>

      {/* Business rules */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl text-brand-dark text-center mb-8">
            Service policies
          </h2>
          <ul className="space-y-3">
            {rules.map((rule) => (
              <li
                key={rule.text}
                className="flex items-center gap-4 bg-brand-off-white rounded-2xl px-5 py-4 font-body text-brand-dark"
              >
                <span className="text-xl">{rule.icon}</span>
                {rule.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-off-white py-16 px-4 text-center">
        <h2 className="font-display text-3xl text-brand-dark mb-4">
          Sounds good? Let&apos;s go.
        </h2>
        <Link
          href="/signup"
          className="inline-block bg-brand-green hover:bg-brand-green-dark text-white font-body font-bold px-10 py-4 rounded-full text-lg transition-colors"
        >
          Start My Service 🐾
        </Link>
      </section>
    </div>
  );
}
