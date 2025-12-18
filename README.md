# Payment Checkout Sandbox (Portfolio)

A realistic checkout UI (PayPal + card) that demonstrates production-style concerns:

## What’s included
- PayPal button → login modal (simulated)
- Card checkout:
  - **Luhn** card validation
  - Expiry (MM/YY) must not be expired
  - CVV 3–4 digits
  - Billing address validation (country/state/zip)
  - Saved cards stored in **localStorage**
  - Optional **3‑D Secure (3DS) OTP verification** step

## Tech
- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Zustand (checkout step state machine)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

### Test cards
- Valid: 4242 4242 4242 4242
- Invalid example: 4242 4242 4242 4241
