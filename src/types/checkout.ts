export type PaymentMethod = "PAYPAL" | "CARD";

export type OrderItem = { name: string; qty: number; price: number };

export type Order = {
  id: string;
  merchant: string;
  currency: "USD";
  items: OrderItem[];
  tax: number;
  shipping: number;
};

export type BillingAddress = {
  line1: string;
  line2: string;
  city: string;
  state: string;
  zip: string;
  country: "US" | "CA" | "IN" | "GB";
};

export type SavedCard = {
  id: string;
  brand: string;
  masked: string;
  exp: string;
  holder: string;
};

export type Receipt = {
  orderId: string;
  paidAtIso: string;
  method: PaymentMethod;
  masked: string;
  authCode: string;
  total: number;
  risk: "LOW" | "MEDIUM" | "HIGH";
};
