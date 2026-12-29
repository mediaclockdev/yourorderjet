import type { Metadata } from "next";
import MenuList from "./menu-list";

export const metadata: Metadata = { title: "Menu" };

export default function Page() {
  return <MenuList />;
}
