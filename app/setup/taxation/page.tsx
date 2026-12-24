import type { Metadata } from "next";
import Taxation from "./taxation";

export const metadata: Metadata = { title: "Pricing & Taxes" };

export default function Page() {
  return <Taxation />;
}
