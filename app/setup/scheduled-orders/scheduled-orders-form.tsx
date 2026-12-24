"use client";

import { useState } from "react";
import { ServiceCard } from "../_components/service-card";
import { ServiceQuestion } from "../_components/service-question";
import { useStepState } from "../use-step-state";

export default function ScheduledOrdersForm() {
  const [allowed, setAllowed] = useStepState("scheduled.allowed", true);
  const [helpOpen, setHelpOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setMessage("The next section, Payment methods & taxes, isn't available yet.");
      }}
      onChange={() => setMessage("")}
    >
      <ServiceCard title="Scheduled orders" message={message} narrow>
        <div className="py-2">
          <ServiceQuestion
            question="Allow clients to request a specific fulfillment time:"
            small
            name="allows-scheduling"
            value={allowed}
            onChange={setAllowed}
          />
        </div>
        <div className="mt-6 border-t border-line/50 pt-5">
          <button
            type="button"
            aria-expanded={helpOpen}
            aria-controls="scheduling-help"
            onClick={() => setHelpOpen(!helpOpen)}
            className="text-left text-sm/[22px] font-medium underline underline-offset-2"
          >
            How this works outside opening hours
          </button>
          <p id="scheduling-help" hidden={!helpOpen} className="mt-2 text-sm/[22px] text-muted">
            {allowed
              ? "While you are closed, customers can still place an order for a time when you are open."
              : "While you are closed, customers can't place orders. They can order again when you open."}
          </p>
        </div>
      </ServiceCard>
    </form>
  );
}
