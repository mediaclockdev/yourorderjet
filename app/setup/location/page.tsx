import type { Metadata } from "next";
import LocationMap from "./location-map";

export const metadata: Metadata = { title: "Location" };

export default function Page() {
  return <LocationMap />;
}
