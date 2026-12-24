import type { Metadata } from "next";
import PickupForm from "./pickup-form";

export const metadata: Metadata = { title: "Pickup" };

export default function Page() {
  return <PickupForm />;
}
