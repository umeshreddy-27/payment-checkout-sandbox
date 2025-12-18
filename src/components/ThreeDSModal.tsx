"use client";

import { useEffect, useMemo, useState } from "react";
import { Modal } from "@/components/Modal";
import { Field } from "@/components/Field";
import { Pill } from "@/components/Pill";

function genCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function ThreeDSModal({
  open,
  onCancel,
  onVerified,
}: {
  open: boolean;
  onCancel: () => void;
  onVerified: () => Promise<void>;
}) {
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const code = useMemo(() => genCode(), [open]); // regenerates when opened

  useEffect(() => {
    if (open) {
      setOtp("");
      setErr(null);
      setBusy(false);
    }
  }, [open]);

  async function verify() {
    setErr(null);
    if (otp.trim() !== code) return setErr("Invalid code. Use the code shown in the hint.");
    try {
      setBusy(true);
      await onVerified();
    } catch (e: any) {
      setErr(e?.message || "Verification failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal open={open} title="3‑D Secure Verification" onClose={onCancel}>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Confirm it’s you</div>
          <Pill label={busy ? "Verifying…" : "3DS"} tone="NEUTRAL" />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
          We sent a one‑time passcode to your phone. Enter it to continue.
          <div className="mt-2 text-xs text-slate-500">
            Sandbox hint code: <span className="font-semibold">{code}</span>
          </div>
        </div>

        <Field label="One‑time passcode" value={otp} onChange={setOtp} placeholder="6 digits" inputMode="numeric" maxLength={6} />

        {err ? <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</div> : null}

        <div className="flex gap-2">
          <button onClick={onCancel} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold shadow-soft hover:bg-slate-50">
            Cancel
          </button>
          <button onClick={verify} disabled={busy} className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-soft disabled:opacity-50">
            Verify
          </button>
        </div>
      </div>
    </Modal>
  );
}
