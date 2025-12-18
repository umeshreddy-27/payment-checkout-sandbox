export function Field({
  label,
  value,
  onChange,
  placeholder,
  error,
  inputMode,
  maxLength,
  right,
  autoComplete,
  type,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
  right?: React.ReactNode;
  autoComplete?: string;
  type?: string;
}) {
  return (
    <label className="block space-y-1">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">{label}</span>
        {right}
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        autoComplete={autoComplete}
        type={type || "text"}
        className={
          "w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 " +
          (error ? "border-rose-200 focus:ring-rose-100" : "border-slate-200 focus:ring-slate-200")
        }
      />
      {error ? <div className="text-xs text-rose-600">{error}</div> : null}
    </label>
  );
}
