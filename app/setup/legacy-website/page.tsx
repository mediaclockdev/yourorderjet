import type { Metadata } from "next";
import LegacyWebsiteForm from "./legacy-website-form";

export const metadata: Metadata = { title: "Legacy website" };

export default function Page() {
  return <LegacyWebsiteForm />;
}
