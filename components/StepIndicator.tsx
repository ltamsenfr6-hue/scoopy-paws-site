interface Props {
  current: number;
  total: number;
}

export default function StepIndicator({ current, total }: Props) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="font-body text-sm text-brand-gray">
          Step {current} of {total}
        </span>
        <span className="font-body text-sm font-bold text-brand-blue">
          {Math.round((current / total) * 100)}% complete
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-brand-blue h-2 rounded-full transition-all duration-300"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
      <div className="flex justify-between mt-2">
        {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
          <div
            key={step}
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-body font-bold transition-colors ${
              step < current
                ? "bg-brand-blue text-white"
                : step === current
                ? "bg-brand-blue text-white ring-4 ring-brand-blue-light"
                : "bg-gray-200 text-brand-gray"
            }`}
          >
            {step < current ? "✓" : step}
          </div>
        ))}
      </div>
    </div>
  );
}
