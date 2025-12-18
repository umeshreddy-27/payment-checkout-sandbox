import "./globals.css";

export const metadata = {
  title: "Payment Checkout Sandbox",
  description: "Portfolio: Payment checkout UI with card validation + billing + 3DS simulation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
