"use client";
export function PayPalButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-xl bg-[#ffc439] px-4 py-3 text-sm font-semibold text-slate-900 shadow-soft hover:brightness-95"
      aria-label="Pay with PayPal"
    >
      <span className="inline-flex items-center gap-2">
        <span className="rounded-md bg-white/70 px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#003087]">Pay</span>
        <span className="rounded-md bg-white/70 px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#009cde]">Pal</span>
        <span className="ml-1 text-xs font-medium text-slate-700">Checkout</span>
      </span>
    </button>
  );
}
