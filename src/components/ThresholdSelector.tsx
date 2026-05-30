export function ThresholdSelector({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="text-xs font-black text-slate-600">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`h-9 rounded-full px-3 text-xs font-bold ${value === option ? "bg-shuguang-red text-white" : "bg-slate-100 text-slate-600"}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
