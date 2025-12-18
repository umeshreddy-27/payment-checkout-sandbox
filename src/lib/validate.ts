import { onlyDigits } from "@/lib/format";

export function luhnValid(cardNumber: string) {
  const digits = onlyDigits(cardNumber);
  if (digits.length < 12) return false;
  let sum = 0;
  let dbl = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (dbl) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

export function expiryValid(mmYY: string) {
  const cleaned = mmYY.replace(/\s/g, "");
  const m = cleaned.match(/^(\d{2})\/(\d{2})$/);
  if (!m) return { ok: false, msg: "Use MM/YY" };
  const mm = Number(m[1]);
  const yy = Number(m[2]);
  if (mm < 1 || mm > 12) return { ok: false, msg: "Month 01-12" };

  const year = 2000 + yy;
  const now = new Date();
  const exp = new Date(year, mm, 0, 23, 59, 59);
  if (exp < now) return { ok: false, msg: "Card expired" };
  if (year > now.getFullYear() + 20) return { ok: false, msg: "Invalid year" };
  return { ok: true, msg: "" };
}

export function cvvValid(cvv: string) {
  const d = onlyDigits(cvv);
  if (d.length < 3 || d.length > 4) return { ok: false, msg: "3–4 digits" };
  return { ok: true, msg: "" };
}

export function nameValid(name: string) {
  const t = name.trim();
  if (t.length < 3) return { ok: false, msg: "Enter full name" };
  if (!/^[a-zA-Z .'-]+$/.test(t)) return { ok: false, msg: "Letters only" };
  return { ok: true, msg: "" };
}

export function zipValid(zip: string) {
  const d = onlyDigits(zip);
  if (d.length !== 5) return { ok: false, msg: "5 digits" };
  return { ok: true, msg: "" };
}

export function required(v: string, label: string) {
  if (!v.trim()) return { ok: false, msg: `${label} required` };
  return { ok: true, msg: "" };
}

export function emailValid(email: string) {
  const t = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return { ok: false, msg: "Invalid email" };
  return { ok: true, msg: "" };
}
