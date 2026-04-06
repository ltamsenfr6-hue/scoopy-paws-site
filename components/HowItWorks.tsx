const steps = [
  {
    number: "1",
    title: "Enter your address",
    description: "We check your location to confirm you're in our service area.",
  },
  {
    number: "2",
    title: "Pick your plan",
    description: "Choose based on how many dogs you have. No contracts.",
  },
  {
    number: "3",
    title: "We handle the rest 🐾",
    description: "We show up weekly, clean the yard, and leave a gate photo.",
  },
];

export default function HowItWorks() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {steps.map((step) => (
        <div
          key={step.number}
          className="bg-white rounded-2xl shadow-sm p-6 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-brand-blue text-white font-display text-2xl flex items-center justify-center mx-auto mb-4">
            {step.number}
          </div>
          <h3 className="font-display text-xl text-brand-dark mb-2">
            {step.title}
          </h3>
          <p className="font-body text-brand-gray text-sm">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
