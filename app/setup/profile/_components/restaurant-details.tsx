import { type ComponentProps, useState } from "react";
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

/** 6 to 15 digits, so 13 12 34 and +61 numbers both pass, with spaces, brackets and dashes allowed. */
const PHONE = "\\s*\\+?([\\s\\(\\)\\-]*[0-9]){6,15}\\s*";

/** A required field whose error shows below it, on every wrong field at once, when the form is submitted. */
function DetailField({
  formatError = "",
  ...props
}: ComponentProps<typeof TextField> & { name: string; formatError?: string }) {
  const [value, setValue] = useStepState(`profile.${props.name}`, "");
  const [error, setError] = useState("");
  return (
    <TextField
      value={value}
      onChange={(event) => {
        setValue(event.target.value);
        setError("");
      }}
      onInvalid={(event) => {
        // Replaces the browser's pop-up, and with it the move to the first wrong field.
        event.preventDefault();
        const input = event.currentTarget;
        setError(value.trim() ? formatError : `Enter the ${props.label.toLowerCase()}.`);
        if (input.form?.querySelector("input:invalid") === input) input.focus();
      }}
      error={error}
      required
      pattern={NOT_BLANK}
      {...props}
    />
  );
}

export function RestaurantDetails() {
  const [timezone, setTimezone] = useTimezone();

  return (
    <Card className="flex flex-col gap-5 border-line/40 p-5 md:p-6">
      <div>
        <h2 className="text-base/6 font-semibold">Restaurant Details</h2>
        <p className="mt-0.5 text-xs/4 font-medium tracking-[0.2px] text-muted">All fields are required.</p>
      </div>
      <DetailField
        label="Restaurant Name"
        name="name"
        autoComplete="organization"
        placeholder="Your Order Jet"
      />
      <DetailField
        label="Street Address"
        name="address"
        autoComplete="street-address"
        placeholder="248 Mercer Street, Suite 4B, Victoria"
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <DetailField
          label="Contact Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          pattern={PHONE}
          formatError="Enter a valid phone number, such as 0400 000 000."
          placeholder="+61 347 596 724"
          inputClassName="font-mono"
        />
        <DetailField
          label="Support Email"
          name="email"
          type="email"
          autoComplete="email"
          formatError="Enter a valid email address, such as name@example.com."
          placeholder="hello@yourorderjet.order"
        />
        <SelectField
          label="Timezone"
          name="timezone"
          options={timezones}
          value={timezone}
          onChange={(event) => setTimezone(event.target.value)}
          arrow={false}
          className="xl:col-span-2"
          inputClassName="pl-[18px] font-normal"
        />
      </div>
    </Card>
  );
}
