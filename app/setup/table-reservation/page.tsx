import type { Metadata } from "next";
import TableReservationForm from "./table-reservation-form";

export const metadata: Metadata = { title: "Table reservation" };

export default function Page() {
  return <TableReservationForm />;
}
