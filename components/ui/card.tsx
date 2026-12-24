import type { ComponentProps } from "react";

const variants = {
  flat: "rounded-3xl",
  compact: "rounded-2xl",
  raised: "rounded-2xl shadow-xs",
  floating: "rounded-3xl shadow-md",
};

/** A white bordered panel. Pass the border colour in className: the design varies its strength. */
export function Card({
  variant = "flat",
  className = "",
  ...props
}: ComponentProps<"section"> & { variant?: keyof typeof variants }) {
  return <section className={`border bg-white ${variants[variant]} ${className}`} {...props} />;
}
