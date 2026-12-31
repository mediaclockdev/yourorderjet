import type { Metadata } from "next";
import AppInstallation from "./app-installation";

export const metadata: Metadata = { title: "Order Taking App" };

export default function Page() {
  return <AppInstallation />;
}
