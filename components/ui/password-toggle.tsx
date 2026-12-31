import type { ComponentProps } from "react";
import { Icon } from "./icon";

/** The eye at the end of a password field. The icon shows what pressing it does. */
export function PasswordToggle({
  shown,
  className = "",
  ...props
}: Omit<ComponentProps<"button">, "type"> & { shown: boolean }) {
  return (
    <button
      type="button"
      aria-label={shown ? "Hide password" : "Show password"}
      className={`grid h-full w-11 shrink-0 place-items-center text-muted -outline-offset-4 hover:text-ink ${className}`}
      {...props}
    >
      <Icon name={shown ? "eye-off" : "eye"} width={20} height={30} tint />
    </button>
  );
}
