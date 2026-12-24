import type { Metadata } from "next";
import OpeningHours from "./opening-hours";

export const metadata: Metadata = { title: "Opening hours" };

export default function Page() {
  return <OpeningHours />;
}
