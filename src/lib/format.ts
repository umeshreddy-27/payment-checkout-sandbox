export function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}
export function onlyDigits(s: string) {
  return s.replace(/\D/g, "");
}
export function formatCardNumber(raw: string) {
  const d = onlyDigits(raw).slice(0, 19);
  const parts: string[] = [];
  for (let i = 0; i < d.length; i += 4) parts.push(d.slice(i, i + 4));
  return parts.join(" ");
}
export function formatExp(raw: string) {
  const d = onlyDigits(raw).slice(0, 4);
  if (d.length <= 2) return d;
  return `${d.slice(0, 2)}/${d.slice(2)}`;
}
export function maskCard(num: string) {
  const d = onlyDigits(num);
  const last4 = d.slice(-4) || "0000";
  return `•••• •••• •••• ${last4}`;
}
