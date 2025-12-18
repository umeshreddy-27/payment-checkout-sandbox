export function Select({
  label,
  value,
  onChange,
  options,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  error?: string;
}) {
  return (
    <label className="block space-y-1">
      <div className="text-xs font-medium text-slate-600">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={
          "w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 " +
          (error ? "border-rose-200 focus:ring-rose-100" : "border-slate-200 focus:ring-slate-200")
        }
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error ? <div className="text-xs text-rose-600">{error}</div> : null}
    </label>
  );
}
