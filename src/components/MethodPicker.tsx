"use client";

import { Card } from "@/components/Card";
import { PayPalButton } from "@/components/PayPalButton";
import { useCheckoutStore } from "@/store/checkoutStore";

export function MethodPicker() {
  const select = useCheckoutStore((s) => s.select);

  return (
    <Card title="Choose payment method">
      <div className="space-y-3">
        <PayPalButton onClick={() => select("PAYPAL")} />
        <button onClick={() => select("CARD")} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold shadow-soft hover:bg-slate-50">
          Pay with debit or credit card
        </button>
        <div className="text-xs text-slate-500">Portfolio sandbox — no real payments.</div>
      </div>
    </Card>
  );
}
