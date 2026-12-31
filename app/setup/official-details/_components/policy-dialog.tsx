import { type ReactNode, type RefObject, useId, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";

/** Open it with `dialogRef.current.showModal()`. */
export function PolicyDialog({
  dialogRef,
  title,
  action,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  action: { label: string; onClick: () => void };
  children: ReactNode;
}) {
  const id = useId();

  // Next.js keeps this page mounted but hidden after navigation, so close the modal on the way out.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={id}
      className="m-auto w-[calc(100%-2rem)] max-w-[640px] rounded-3xl bg-white text-ink backdrop:bg-ink/45"
    >
      <header className="flex items-center justify-between gap-4 border-b border-line/50 px-5 py-4 sm:px-7">
        <h2 id={id} className="font-display text-[22px]/7 font-bold">
          {title}
        </h2>
        <Button className="px-6!" onClick={action.onClick}>
          {action.label}
        </Button>
      </header>
      <div className="px-5 py-7 text-sm/6 font-normal sm:px-7">{children}</div>
    </dialog>
  );
}
