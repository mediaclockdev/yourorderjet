import type { ComponentProps } from "react";
import { fieldStyles } from "./text-field";

export function TextAreaField({
  label,
  variant = "box",
  className = "",
  ...props
}: ComponentProps<"textarea"> & { label: string; variant?: keyof typeof fieldStyles }) {
  return (
    <label className={`${fieldStyles[variant].label} ${className}`}>
      {label}
      <textarea
        className="mt-1.5 block w-full resize-y rounded-2xl border border-line bg-white px-3 py-2 text-sm/[22px] font-medium tracking-normal placeholder:text-muted/75"
        {...props}
      />
    </label>
  );
}
