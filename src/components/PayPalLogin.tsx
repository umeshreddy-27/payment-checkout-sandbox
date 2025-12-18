"use client";

import { useState } from "react";
import { Modal } from "@/components/Modal";
import { Field } from "@/components/Field";
import { Pill } from "@/components/Pill";
import { emailValid } from "@/lib/validate";
import { useCheckoutStore } from "@/store/checkoutStore";

export function PayPalLogin({ open }: { open: boolean }) {
  const back = useCheckoutStore((s) => s.back);
  const pay = useCheckoutStore((s) => s.payWithPayPal);
  const step = useCheckoutStore((s) => s.step);

  const [email, setEmail] = useState("demo.user@example.com");
  const [pwd, setPwd] = useState("password");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setErr(null);
    const ev = emailValid(email);
    if (!ev.ok) return setErr(ev.msg);
    if (pwd.trim().length < 6) return setErr("Password must be 6+ chars");

    try {
      setBusy(true);
      await pay(email);
    } catch (e: any) {
      setErr(e?.message || "Payment failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal open={open} title="PayPal" onClose={back}>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-900">Log in to PayPal</div>
          <Pill label={busy || step === "PROCESSING" ? "Processing…" : "Sandbox"} tone="NEUTRAL" />
        </div>

        <Field label="Email" value={email} onChange={setEmail} placeholder="you@email.com" autoComplete="email" />
        <Field label="Password" value={pwd} onChange={setPwd} placeholder="••••••••" autoComplete="current-password" type="password" />

        {err ? <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</div> : null}

        <button onClick={submit} disabled={busy} className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-soft disabled:opacity-50">
          Continue
        </button>

        <div className="text-xs text-slate-500">Tip: sometimes it intentionally fails to show error handling.</div>
      </div>
    </Modal>
  );
}
