"use client";

import { useRouter } from "next/navigation";
import { ServiceCard } from "../_components/service-card";
import { ServiceQuestion } from "../_components/service-question";
import { useStepState } from "../use-step-state";
import { ReservationSettings } from "./_components/reservation-settings";

export default function TableReservationForm() {
  const router = useRouter();
  const [offered, setOffered] = useStepState("table.offered", true);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/setup/on-premise");
      }}
    >
      <ServiceCard title="Table reservation">
        <ServiceQuestion
          question="Do you offer table reservation?"
          name="offers-tables"
          value={offered}
          onChange={setOffered}
        />
        {offered && <ReservationSettings />}
      </ServiceCard>
    </form>
  );
}
