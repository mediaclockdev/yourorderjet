import type { Metadata } from "next";
import RestaurantInformation from "./restaurant-information";

export const metadata: Metadata = { title: "Official details & policy" };

export default function Page() {
  return <RestaurantInformation />;
}
