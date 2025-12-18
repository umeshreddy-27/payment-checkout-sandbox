"use client";

import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { money } from "@/lib/format";
import { useCheckoutStore } from "@/store/checkoutStore";

export function Success() {
  const receipt = useCheckoutStore((s) => s.receipt);
  const billing = useCheckoutStore((s) => s.billing);
  const reset = useCheckoutStore((s) => s.reset);

  if (!receipt) return null;

  return (
    <Card
      title="Payment successful"
      right={
        <button onClick={reset} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium shadow-soft hover:bg-slate-50">
          New checkout
        </button>
      }
    >
      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-emerald-800">Receipt</div>
          <Pill label={`Risk: ${receipt.risk}`} tone={receipt.risk === "LOW" ? "OK" : receipt.risk === "MEDIUM" ? "WARN" : "BAD"} />
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Row label="Order ID" value={receipt.orderId} />
            <Row label="Paid at" value={new Date(receipt.paidAtIso).toLocaleString()} />
            <Row label="Method" value={receipt.method === "PAYPAL" ? "PayPal" : "Card"} />
            <Row label="Source" value={receipt.masked} />
            <Row label="Auth code" value={receipt.authCode} />
            <Row label="Total" value={money(receipt.total)} strong />
          </div>
        </div>

        {billing ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-700">Billing</div>
            <div className="mt-2 text-sm text-slate-700">
              <div>{billing.line1}</div>
              {billing.line2 ? <div>{billing.line2}</div> : null}
              <div>
                {billing.city}, {billing.state} {billing.zip} · {billing.country}
              </div>
            </div>
          </div>
        ) : null}

        <div className="text-xs text-slate-500">
          Includes: card validation (Luhn/expiry/CVV), billing validation, saved cards (localStorage), and optional 3DS verification.
        </div>
      </div>
    </Card>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-white/70 px-3 py-2 ring-1 ring-emerald-200">
      <div className="text-xs text-slate-600">{label}</div>
      <div className={strong ? "text-sm font-semibold" : "text-sm font-medium"}>{value}</div>
    </div>
  );
}
