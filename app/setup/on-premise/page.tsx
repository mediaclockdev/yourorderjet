import type { Metadata } from "next";
import OnPremiseForm from "./on-premise-form";

export const metadata: Metadata = { title: "On premise" };

export default function Page() {
  return <OnPremiseForm />;
}
