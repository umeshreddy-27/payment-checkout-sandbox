"use client";

import { useEffect, useMemo, useState } from "react";
import { Card as Wrap } from "@/components/Card";
import { Field } from "@/components/Field";
import { Select } from "@/components/Select";
import { Pill } from "@/components/Pill";
import { SavedCards } from "@/components/SavedCards";
import { ThreeDSModal } from "@/components/ThreeDSModal";
import type { BillingAddress, SavedCard } from "@/types/checkout";
import { formatCardNumber, formatExp, maskCard } from "@/lib/format";
import { cvvValid, expiryValid, luhnValid, nameValid, required, zipValid } from "@/lib/validate";
import { brandFromNumber, should3DS } from "@/lib/mock";
import { loadCards, saveCards } from "@/lib/storage";
import { useCheckoutStore } from "@/store/checkoutStore";

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

const STATE_OPTIONS = [
  { value: "", label: "Select" },
  { value: "MN", label: "MN" },
  { value: "CA", label: "CA" },
  { value: "TX", label: "TX" },
  { value: "NY", label: "NY" },
  { value: "IL", label: "IL" },
];

const COUNTRY_OPTIONS = [
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "IN", label: "India" },
  { value: "GB", label: "United Kingdom" },
];

export function CardCheckout() {
  const back = useCheckoutStore((s) => s.back);
  const pay = useCheckoutStore((s) => s.payWithCard);
  const setBilling = useCheckoutStore((s) => s.setBilling);
  const step = useCheckoutStore((s) => s.step);

  const [saved, setSaved] = useState<SavedCard[]>([]);
  const [selectedSavedId, setSelectedSavedId] = useState<string | null>(null);

  const [name, setName] = useState("Umesh Goli");
  const [number, setNumber] = useState("4242 4242 4242 4242");
  const [exp, setExp] = useState("12/30");
  const [cvv, setCvv] = useState("123");
  const [save, setSave] = useState(true);

  const [billing, setBillingLocal] = useState<BillingAddress>({
    line1: "123 Nicollet Mall",
    line2: "Apt 8",
    city: "Minneapolis",
    state: "MN",
    zip: "55401",
    country: "US",
  });

  const [need3ds, setNeed3ds] = useState(false);
  const [show3ds, setShow3ds] = useState(false);

  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const cards = loadCards();
    setSaved(cards);
  }, []);

  const brand = useMemo(() => brandFromNumber(number), [number]);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};

    const nv = nameValid(name);
    if (!nv.ok) e.name = nv.msg;

    if (!luhnValid(number)) e.number = "Invalid card number";
    const ex = expiryValid(exp);
    if (!ex.ok) e.exp = ex.msg;

    const cv = cvvValid(cvv);
    if (!cv.ok) e.cvv = cv.msg;

    const r1 = required(billing.line1, "Address");
    if (!r1.ok) e.line1 = r1.msg;
    const rc = required(billing.city, "City");
    if (!rc.ok) e.city = rc.msg;
    if (!billing.state) e.state = "State required";

    const zv = zipValid(billing.zip);
    if (!zv.ok) e.zip = zv.msg;

    return e;
  }, [name, number, exp, cvv, billing]);

  const canPay = Object.keys(errors).length === 0;

  function onSelectSaved(id: string) {
    const c = saved.find((x) => x.id === id);
    if (!c) return;
    setSelectedSavedId(id);
    // In real apps you would tokenize and not refill raw PAN. Here we just show the saved card selection.
    setErr(null);
  }

  function onRemoveSaved(id: string) {
    const next = saved.filter((c) => c.id !== id);
    setSaved(next);
    saveCards(next);
    if (selectedSavedId === id) setSelectedSavedId(null);
  }

  function persistSavedCard() {
    const entry: SavedCard = { id: uid("CARD"), brand, masked: maskCard(number), exp, holder: name.trim() };
    const next = [entry, ...saved].slice(0, 4);
    setSaved(next);
    saveCards(next);
    setSelectedSavedId(entry.id);
  }

  async function submitWithPossible3DS() {
    setErr(null);

    // if user selected saved card, we still need CVV for realism; validations already cover CVV.
    if (!canPay) return setErr("Please fix the highlighted fields.");

    setBilling(billing);

    const requires3ds = should3DS(number);
    setNeed3ds(requires3ds);

    if (requires3ds) {
      setShow3ds(true);
      return;
    }
    await doPay();
  }

  async function doPay() {
    try {
      setBusy(true);
      await pay(number);
      if (save) persistSavedCard();
    } catch (e: any) {
      setErr(e?.message || "Payment failed");
    } finally {
      setBusy(false);
    }
  }

  async function verified3dsThenPay() {
    setShow3ds(false);
    await doPay();
  }

  return (
    <>
      <Wrap
        title="Pay with card"
        right={
          <div className="flex items-center gap-2">
            <Pill label={brand} tone="NEUTRAL" />
            {need3ds ? <Pill label="3DS" tone="WARN" /> : null}
            <button onClick={back} className="rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-slate-50">Back</button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700">Saved cards</div>
            <SavedCards cards={saved} selectedId={selectedSavedId} onSelect={onSelectSaved} onRemove={onRemoveSaved} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Name on card" value={name} onChange={setName} placeholder="Full name" error={errors.name} autoComplete="cc-name" />
            <Field
              label="Card number"
              value={number}
              onChange={(v) => { setSelectedSavedId(null); setNumber(formatCardNumber(v)); }}
              placeholder="1234 5678 9012 3456"
              error={errors.number}
              inputMode="numeric"
              autoComplete="cc-number"
              right={<span className="text-[11px] font-semibold text-slate-500">{brand}</span>}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Field label="Expiry" value={exp} onChange={(v) => setExp(formatExp(v))} placeholder="MM/YY" error={errors.exp} inputMode="numeric" maxLength={5} autoComplete="cc-exp" />
            <Field label="CVV" value={cvv} onChange={setCvv} placeholder="123" error={errors.cvv} inputMode="numeric" maxLength={4} autoComplete="cc-csc" />
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
              <div className="font-semibold text-slate-700">Card brands</div>
              <div className="mt-1">VISA / MasterCard / AmEx / Discover (detected automatically)</div>
            </div>
          </div>

          <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-700">Billing address</div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Address line 1" value={billing.line1} onChange={(v) => setBillingLocal({ ...billing, line1: v })} placeholder="Street address" error={errors.line1} autoComplete="address-line1" />
              <Field label="Address line 2" value={billing.line2} onChange={(v) => setBillingLocal({ ...billing, line2: v })} placeholder="Apt, suite, etc. (optional)" autoComplete="address-line2" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Field label="City" value={billing.city} onChange={(v) => setBillingLocal({ ...billing, city: v })} placeholder="City" error={errors.city} autoComplete="address-level2" />
              <Select label="State" value={billing.state} onChange={(v) => setBillingLocal({ ...billing, state: v })} options={STATE_OPTIONS} error={errors.state} />
              <Field label="ZIP" value={billing.zip} onChange={(v) => setBillingLocal({ ...billing, zip: v })} placeholder="12345" error={errors.zip} inputMode="numeric" maxLength={5} autoComplete="postal-code" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Select label="Country" value={billing.country} onChange={(v) => setBillingLocal({ ...billing, country: v as any })} options={COUNTRY_OPTIONS} />
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                <div className="font-semibold text-slate-700">Security checks</div>
                <div className="mt-1">Luhn + Expiry + CVV + Billing validation + optional 3DS step.</div>
              </div>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} />
            Save card for future purchases (localStorage sandbox)
          </label>

          {err ? <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</div> : null}

          <button onClick={submitWithPossible3DS} disabled={busy || step === "PROCESSING"} className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-soft disabled:opacity-50">
            {busy || step === "PROCESSING" ? "Processing…" : "Pay now"}
          </button>

          <div className="text-xs text-slate-500">
            Test card: <span className="font-medium">4242 4242 4242 4242</span>. Try invalid numbers to see validation. 3DS may be required for some attempts.
          </div>
        </div>
      </Wrap>

      <ThreeDSModal open={show3ds} onCancel={() => setShow3ds(false)} onVerified={verified3dsThenPay} />
    </>
  );
}
