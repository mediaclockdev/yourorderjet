import type { Metadata } from "next";
import PaymentMethods from "./payment-methods";

export const metadata: Metadata = { title: "Payment Methods" };

export default function Page() {
  return <PaymentMethods />;
}
