import type { ComponentProps } from "react";

/** Keep it rendered while empty, so screen readers announce the message when it appears. */
export function FieldError({ className = "", ...props }: ComponentProps<"p">) {
  return <p role="alert" className={`text-brand ${className}`} {...props} />;
}
