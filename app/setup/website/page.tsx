import type { Metadata } from "next";
import WebsiteForm from "./website-form";

export const metadata: Metadata = { title: "Restaurant website" };

export default function Page() {
  return <WebsiteForm />;
}
