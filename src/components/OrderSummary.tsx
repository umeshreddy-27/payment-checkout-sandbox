"use client";

import { Card } from "@/components/Card";
import { money } from "@/lib/format";
import { orderTotal } from "@/lib/mock";
import { useCheckoutStore } from "@/store/checkoutStore";

export function OrderSummary() {
  const order = useCheckoutStore((s) => s.order);
  const total = orderTotal(order);
  const itemsTotal = order.items.reduce((sum, it) => sum + it.qty * it.price, 0);

  return (
    <Card title="Order Summary">
      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <div className="text-slate-600">Merchant</div>
          <div className="font-medium">{order.merchant}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="text-xs font-semibold text-slate-700">Items</div>
          <div className="mt-2 space-y-2">
            {order.items.map((it) => (
              <div key={it.name} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate font-medium">{it.name}</div>
                  <div className="text-xs text-slate-500">Qty {it.qty}</div>
                </div>
                <div className="shrink-0 font-medium">{money(it.qty * it.price)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-1 rounded-xl border border-slate-200 bg-white p-3">
          <Row label="Items" value={money(itemsTotal)} />
          <Row label="Tax" value={money(order.tax)} />
          <Row label="Shipping" value={money(order.shipping)} />
          <div className="my-2 h-px bg-slate-100" />
          <Row label="Total" value={money(total)} strong />
        </div>

        <div className="text-xs text-slate-500">
          Order ID: <span className="font-medium text-slate-700">{order.id}</span>
        </div>
      </div>
    </Card>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div className={"text-slate-600 " + (strong ? "font-semibold" : "")}>{label}</div>
      <div className={strong ? "font-semibold" : "font-medium"}>{value}</div>
    </div>
  );
}
