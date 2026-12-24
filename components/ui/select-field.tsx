import type { ComponentProps } from "react";
import { Icon } from "./icon";
import { fieldStyles } from "./text-field";

/** A labelled native select. `className` styles the wrapper. */
export function SelectField({
  label,
  options,
  variant = "filled",
  className = "",
  inputClassName = "",
  arrow = true,
  placeholder,
  ...props
}: ComponentProps<"select"> & {
  label: string;
  options: string[];
  variant?: keyof typeof fieldStyles;
  inputClassName?: string;
  arrow?: boolean;
  /** Shown while the value is "". */
  placeholder?: string;
}) {
  const styles = fieldStyles[variant];
  return (
    <label className={`relative ${styles.label} ${className}`}>
      {label}
      <select className={`${styles.input} cursor-pointer appearance-none ${inputClassName}`} {...props}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      {arrow && <Icon name="chevron-down" className={`pointer-events-none absolute right-3 ${variant === "box" ? "bottom-2" : "bottom-2.5"}`} />}
    </label>
  );
}
