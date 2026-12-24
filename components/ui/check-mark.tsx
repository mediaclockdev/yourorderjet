import { Icon } from "./icon";

/** Shows whether the input inside the nearest `group` is checked. `emptyClassName` styles the unchecked circle. */
export function CheckMark({
  icon = "check-filled",
  small = false,
  className = "",
  emptyClassName = "size-5 border-2 border-line",
}: {
  icon?: "check-filled" | "check-brand" | "check-dark";
  small?: boolean;
  className?: string;
  emptyClassName?: string;
}) {
  return (
    <>
      <span className={`shrink-0 rounded-full group-has-checked:hidden ${emptyClassName}`} />
      <Icon name={icon} width={small ? 16 : 20} height={small ? 22 : 28} className={`hidden group-has-checked:block ${className}`} />
    </>
  );
}
