import { create } from "zustand";
import type { BillingAddress, Order, Receipt, PaymentMethod } from "@/types/checkout";
import { makeReceipt, sampleOrder } from "@/lib/mock";

type Step = "SELECT_METHOD" | "PAYPAL_LOGIN" | "CARD_FORM" | "PROCESSING" | "SUCCESS";

type Store = {
  order: Order;
  step: Step;
  method: PaymentMethod | null;
  receipt: Receipt | null;
  billing: BillingAddress | null;

  select: (m: PaymentMethod) => void;
  back: () => void;
  setBilling: (b: BillingAddress) => void;
  payWithPayPal: (email: string) => Promise<void>;
  payWithCard: (cardNumber: string) => Promise<void>;
  reset: () => void;
};

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export const useCheckoutStore = create<Store>((set, get) => ({
  order: sampleOrder(),
  step: "SELECT_METHOD",
  method: null,
  receipt: null,
  billing: null,

  select: (m) => set({ method: m, step: m === "PAYPAL" ? "PAYPAL_LOGIN" : "CARD_FORM" }),

  back: () => {
    const s = get().step;
    if (s === "PAYPAL_LOGIN" || s === "CARD_FORM") set({ step: "SELECT_METHOD", method: null });
  },

  setBilling: (b) => set({ billing: b }),

  payWithPayPal: async (email) => {
    set({ step: "PROCESSING" });
    await sleep(900);
    if (Math.random() < 0.1) {
      set({ step: "PAYPAL_LOGIN" });
      throw new Error("PayPal authorization failed. Try again.");
    }
    const receipt = makeReceipt({ order: get().order, method: "PAYPAL", source: email.trim() });
    set({ receipt, step: "SUCCESS" });
  },

  payWithCard: async (cardNumber) => {
    set({ step: "PROCESSING" });
    await sleep(900);
    if (Math.random() < 0.12) {
      set({ step: "CARD_FORM" });
      throw new Error("Card declined by issuer. Try another card.");
    }
    const receipt = makeReceipt({ order: get().order, method: "CARD", source: "card", cardNumber });
    set({ receipt, step: "SUCCESS" });
  },

  reset: () => set({ order: sampleOrder(), step: "SELECT_METHOD", method: null, receipt: null, billing: null }),
}));
