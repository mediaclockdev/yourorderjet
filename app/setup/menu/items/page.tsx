import type { Metadata } from "next";
import ItemEditor from "./item-editor";

export const metadata: Metadata = { title: "Menu Item" };

export default function Page() {
  return <ItemEditor />;
}
