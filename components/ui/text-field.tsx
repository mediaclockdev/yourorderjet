import { type ComponentProps, type ReactNode, useId } from "react";
import { FieldError } from "./field-error";

/** Pass as `pattern` to reject values that are only spaces. */
export const NOT_BLANK = ".*\\S.*";

export const fieldStyles = {
  filled: {
    label: "block text-sm/5 font-medium",
    input: "mt-1.5 block h-11 w-full rounded-2xl border border-line bg-cream px-3.5 text-sm/[22px] placeholder:text-muted/75",
  },
  outline: {
    label: "block text-sm/[22px] font-medium",
    input: "mt-1.5 w-full rounded-2xl border border-line px-3.5 py-2.5 text-base/6",
  },
  compact: {
    label: "block text-xs/4 font-medium text-muted",
    input:
      "mt-1 block w-full rounded-xl border border-outline bg-white px-3 py-2 text-base/6 font-medium text-ink sm:text-sm/6",
  },
  box: {
    label: "block text-xs/4 font-medium tracking-[0.2px]",
    input:
      "mt-1.5 block h-10 w-full rounded-2xl border border-line bg-white px-3 text-sm/[22px] font-medium tracking-normal",
  },
  section: {
    label: "block text-base/6 font-bold",
    input:
      "mt-1.5 block h-10 w-full rounded-2xl border border-line bg-white px-3.5 text-sm/[22px] font-medium placeholder:text-muted/75",
  },
  pill: {
    label: "block text-xs/4 font-medium tracking-[0.2px] text-muted",
    input:
      "mt-1.5 block h-11 w-full truncate rounded-full border border-line bg-white px-3.5 text-sm/[22px] font-normal tracking-normal text-ink",
  },
  chip: {
    label: "flex items-center gap-2 text-xs/4 font-medium tracking-[0.2px] text-muted",
    input: "h-7 min-w-0 truncate rounded-full border border-line bg-white pr-8 pl-3",
  },
};

/** A labelled input. `className` styles the wrapper; pass `error` ("" when valid) for an inline message. */
export function TextField({
  label,
  variant = "filled",
  error,
  className,
  inputClassName = "",
  hideLabel = false,
  marked = false,
  trailing,
  ...props
}: Omit<ComponentProps<"input">, "id"> & {
  label: string;
  variant?: keyof typeof fieldStyles;
  error?: string;
  inputClassName?: string;
  hideLabel?: boolean;
  /** Shows a * after the label. Screen readers get `required` from the input instead. */
  marked?: boolean;
  /** A control over the right end of the input. Position it yourself, and pad the input with `inputClassName`. */
  trailing?: ReactNode;
}) {
  const id = useId();
  const styles = fieldStyles[variant];
  const hasErrorSlot = error !== undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : styles.label}>
        {label}
        {marked && <span aria-hidden className="text-brand"> *</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasErrorSlot ? `${id}-error` : undefined}
          className={`${styles.input} ${inputClassName}`}
          {...props}
        />
        {trailing}
      </div>
      {hasErrorSlot && (
        <FieldError id={`${id}-error`} className="text-sm/5 not-empty:mt-1.5">
          {error}
        </FieldError>
      )}
    </div>
  );
}
