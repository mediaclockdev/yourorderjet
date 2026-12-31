import type { Metadata } from "next";
import PrivacyForm from "./privacy-form";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return <PrivacyForm />;
}
