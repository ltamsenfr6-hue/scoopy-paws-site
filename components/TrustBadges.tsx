const badges = [
  "Equipment sanitized between every home",
  "Gate photos provided after every visit",
  "Reliable weekly service — Monday through Thursday",
  "Dogs must be secured during service",
];

export default function TrustBadges() {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {badges.map((badge) => (
        <li
          key={badge}
          className="flex items-start gap-3 bg-brand-green-light rounded-2xl px-4 py-3 font-body text-brand-dark"
        >
          <span className="text-brand-green text-xl mt-0.5">✅</span>
          <span>{badge}</span>
        </li>
      ))}
    </ul>
  );
}
