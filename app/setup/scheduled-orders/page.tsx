import type { Metadata } from "next";
import ScheduledOrdersForm from "./scheduled-orders-form";

export const metadata: Metadata = { title: "Scheduled orders" };

export default function Page() {
  return <ScheduledOrdersForm />;
}
