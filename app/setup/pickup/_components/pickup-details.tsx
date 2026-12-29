import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { useRestaurantAddress, useStepState } from "../../use-step-state";
import { HandoffOptions } from "./handoff-options";

const prepTimes = ["5 – 10 mins", "10 – 15 mins", "15 – 20 mins", "20 – 30 mins", "30 – 45 mins", "45 – 60 mins"];

export function PickupDetails({
  handoff,
  onHandoffChange,
  handoffError,
}: {
  handoff: string[];
  onHandoffChange: (handoff: string[]) => void;
  handoffError: string;
}) {
  const [address] = useRestaurantAddress();
  const [prepTime, setPrepTime] = useStepState("pickup.prepTime", "15 – 20 mins");
  const [instructions, setInstructions] = useStepState("pickup.instructions", "");

  return (
    <Card variant="compact" aria-labelledby="pickup-location" className="mt-8 overflow-hidden border-line/50">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line/50 bg-sand/40 px-6 py-4">
        <h2 id="pickup-location" className="flex min-w-0 items-center gap-2.5 text-sm/[22px] font-medium">
          <Icon name="pin" width={20} height={28} />
          <span className="min-w-0 wrap-break-word">Pickup Location: {address}</span>
        </h2>
        <p className="rounded-full bg-leaf-soft px-2.5 py-0.5 font-mono text-xs/4 font-semibold tracking-[0.2px] text-leaf-ink">
          Verified Pin
        </p>
      </div>
      <div className="grid gap-x-5 gap-y-6 p-6 lg:grid-cols-2">
        <SelectField
          label="Estimated Prep Time"
          variant="pill"
          name="prep-time"
          options={prepTimes}
          value={prepTime}
          onChange={(event) => setPrepTime(event.target.value)}
          inputClassName="font-mono"
        />
        <HandoffOptions selected={handoff} onChange={onHandoffChange} error={handoffError} />
        <TextField
          label="Pickup Instructions for Customers"
          variant="pill"
          name="instructions"
          autoComplete="off"
          maxLength={200}
          placeholder="Express pickup shelf near Mercer St entrance. Show your order number at the counter."
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
          className="min-w-0 lg:col-span-2"
          inputClassName="placeholder:text-muted/75"
        />
      </div>
    </Card>
  );
}
