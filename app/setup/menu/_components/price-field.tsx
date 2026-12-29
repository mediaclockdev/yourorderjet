import type { ComponentProps } from "react";
import { TextField } from "@/components/ui/text-field";
import { formatPrice, PRICE_PATTERN } from "../menu-items";

/** A dollar amount. It is tidied to "$4.50" when the field loses focus. */
export function PriceField({
  value,
  onChange,
  ...props
}: Omit<ComponentProps<typeof TextField>, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <TextField
      variant="box"
      inputMode="decimal"
      autoComplete="off"
      placeholder="$0.00"
      required
      pattern={PRICE_PATTERN}
      title="Enter a price such as 4.50"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onBlur={() => formatPrice(value) !== value && onChange(formatPrice(value))}
      inputClassName="font-mono"
      {...props}
    />
  );
}
