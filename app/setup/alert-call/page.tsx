import type { Metadata } from "next";
import AlertCall from "./alert-call";

export const metadata: Metadata = { title: "Alert call" };

export default function Page() {
  return <AlertCall />;
}
