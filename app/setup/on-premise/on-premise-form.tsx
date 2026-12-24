"use client";

import { useRouter } from "next/navigation";
import { ServiceCard } from "../_components/service-card";
import { ServiceQuestion } from "../_components/service-question";
import { useStepState } from "../use-step-state";
import { OrderingSettings } from "./_components/ordering-settings";

export default function OnPremiseForm() {
  const router = useRouter();
  const [offered, setOffered] = useStepState("premise.offered", true);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/setup/opening-hours");
      }}
    >
      <ServiceCard title="On premise">
        <ServiceQuestion
          question="Do you offer on-premise ordering?"
          description="Let dine-in guests browse the menu and order straight from their table or an in-store kiosk."
          name="offers-on-premise"
          value={offered}
          onChange={setOffered}
        />
        {offered && <OrderingSettings />}
      </ServiceCard>
    </form>
  );
}
