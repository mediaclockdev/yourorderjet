import type { Metadata } from "next";
import TermsForm from "./terms-form";

export const metadata: Metadata = { title: "General terms & conditions" };

export default function Page() {
  return <TermsForm />;
}
