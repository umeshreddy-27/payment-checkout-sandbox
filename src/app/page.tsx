"use client";

import { OrderSummary } from "@/components/OrderSummary";
import { PayPalLogin } from "@/components/PayPalLogin";
import { CheckoutRight } from "@/components/CheckoutRight";
import { useCheckoutStore } from "@/store/checkoutStore";

export default function Page() {
  const step = useCheckoutStore((s) => s.step);

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">Portfolio Project</div>
            <div className="text-2xl font-semibold tracking-tight">Payment Checkout Sandbox</div>
            <div className="mt-1 text-xs text-slate-500">Card validation + billing + saved cards + 3‑D Secure simulation</div>
          </div>
          <div className="text-xs text-slate-500">Frontend-only demo</div>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <OrderSummary />
          </div>

          <div className="lg:col-span-7">
            <CheckoutRight />
          </div>
        </div>

        <PayPalLogin open={step === "PAYPAL_LOGIN"} />
      </div>
    </main>
  );
}
