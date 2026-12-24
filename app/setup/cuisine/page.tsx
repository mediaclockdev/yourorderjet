import type { Metadata } from "next";
import { CuisineSetup } from "./cuisine-setup";

export const metadata: Metadata = { title: "Restaurant cuisine" };

export default function Page() {
  return <CuisineSetup />;
}
