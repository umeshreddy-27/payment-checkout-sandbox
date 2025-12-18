import type { Order, Receipt } from "@/types/checkout";
import { maskCard } from "@/lib/format";

export function sampleOrder(): Order {
  return {
    id: "ORD-PP-10492",
    merchant: "Demo Store",
    currency: "USD",
    items: [
      { name: "Noise Cancelling Headphones", qty: 1, price: 129.99 },
      { name: "USB-C Cable (2m)", qty: 2, price: 9.99 },
    ],
    tax: 8.84,
    shipping: 4.99,
  };
}

export function orderTotal(o: Order) {
  const items = o.items.reduce((s, it) => s + it.qty * it.price, 0);
  return Number((items + o.tax + o.shipping).toFixed(2));
}

export function brandFromNumber(n: string) {
  const d = n.replace(/\D/g, "");
  if (/^4/.test(d)) return "VISA";
  if (/^5[1-5]/.test(d)) return "MASTERCARD";
  if (/^3[47]/.test(d)) return "AMEX";
  if (/^6/.test(d)) return "DISCOVER";
  return "CARD";
}

export function should3DS(cardNumber: string) {
  // Realistic-ish: force 3DS for AMEX + some random for others
  const brand = brandFromNumber(cardNumber);
  return brand === "AMEX" || Math.random() < 0.25;
}

export function riskBand() {
  const r = Math.random();
  if (r < 0.7) return "LOW" as const;
  if (r < 0.92) return "MEDIUM" as const;
  return "HIGH" as const;
}

export function makeReceipt(args: { order: Order; method: "PAYPAL" | "CARD"; source: string; cardNumber?: string }): Receipt {
  const total = orderTotal(args.order);
  const authCode = Math.random().toString(36).slice(2, 8).toUpperCase();
  const risk = riskBand();
  return {
    orderId: args.order.id,
    paidAtIso: new Date().toISOString(),
    method: args.method,
    masked: args.method === "CARD" ? maskCard(args.cardNumber || "") : args.source,
    authCode,
    total,
    risk,
  };
}
