import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "btn-primary",
  outline: "rounded-full border border-line px-5 py-2.5 text-sm/5 font-semibold hover:bg-sand",
  success: "rounded-full bg-leaf px-5 py-2 text-xs/4 font-medium tracking-[0.2px] text-white hover:bg-leaf-ink",
  link: "tap text-xs/4 font-medium tracking-[0.2px] text-muted underline underline-offset-2 hover:text-ink",
  ghost: "rounded-full px-4 py-2 text-sm/5 font-medium text-muted",
};

type Variant = { variant?: keyof typeof variants };

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ComponentProps<"button"> & Variant) {
  return <button type={type} className={`${variants[variant]} ${className}`} {...props} />;
}

/** Looks like a Button, for navigation. */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & Variant) {
  return <Link className={`${variants[variant]} ${className}`} {...props} />;
}
