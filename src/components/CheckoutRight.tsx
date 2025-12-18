"use client";

import { MethodPicker } from "@/components/MethodPicker";
import { CardCheckout } from "@/components/CardCheckout";
import { Processing } from "@/components/Processing";
import { Success } from "@/components/Success";
import { useCheckoutStore } from "@/store/checkoutStore";

export function CheckoutRight() {
  const step = useCheckoutStore((s) => s.step);
  return (
    <div className="space-y-4">
      {step === "SELECT_METHOD" ? <MethodPicker /> : null}
      {step === "CARD_FORM" ? <CardCheckout /> : null}
      {step === "PROCESSING" ? <Processing /> : null}
      {step === "SUCCESS" ? <Success /> : null}
    </div>
  );
}
