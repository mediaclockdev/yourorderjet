import type { ComponentProps } from "react";
import { Card } from "@/components/ui/card";
import { SelectField } from "@/components/ui/select-field";
import { NOT_BLANK, TextField } from "@/components/ui/text-field";
import { useStepState, useTimezone } from "../../use-step-state";

const timezones = [
  "Australia/Victoria",
  "Australia/Sydney",
  "Australia/Brisbane",
  "Australia/Adelaide",
  "Australia/Darwin",
  "Australia/Hobart",
  "Australia/Perth",
];

function DetailField({
  initial,
  ...props
}: ComponentProps<typeof TextField> & { name: string; initial: string }) {
  const [value, setValue] = useStepState(`profile.${props.name}`, initial);
  return (
    <TextField
      value={value}
      onChange={(event) => setValue(event.target.value)}
      required
      pattern={NOT_BLANK}
      title={`Enter the ${props.label.toLowerCase()}`}
      {...props}
    />
  );
}

export function RestaurantDetails() {
  const [timezone, setTimezone] = useTimezone();

  return (
    <Card className="flex flex-col gap-5 border-line/40 p-5 md:p-6">
      <h2 className="text-base/6 font-semibold">Restaurant Details</h2>
      <DetailField
        label="Restaurant Name"
        name="name"
        autoComplete="organization"
        initial="Your Order Jet"
      />
      <DetailField
        label="Street Address"
        name="address"
        autoComplete="street-address"
        initial="248 Mercer Street, Suite 4B, Victoria"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <DetailField
          label="Contact Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          initial="+61 347 596 724"
          inputClassName="font-mono"
        />
        <DetailField
          label="Support Email"
          name="email"
          type="email"
          autoComplete="email"
          initial="hello@yourorderjet.order"
        />
        <SelectField
          label="Timezone"
          name="timezone"
          options={timezones}
          value={timezone}
          onChange={(event) => setTimezone(event.target.value)}
          arrow={false}
          className="lg:col-span-2"
          inputClassName="pl-[18px] font-normal"
        />
      </div>
    </Card>
  );
}
