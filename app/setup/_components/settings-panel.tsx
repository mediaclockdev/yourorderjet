import { type ReactNode, useId, useState } from "react";
import { flushSync } from "react-dom";
import { Icon } from "@/components/ui/icon";

export function SettingsPanel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true);
  const id = useId();

  return (
    <section aria-labelledby={id} className="mt-6 overflow-hidden rounded-3xl border border-line/60">
      <h2>
        <button
          type="button"
          id={id}
          aria-expanded={open}
          aria-controls={`${id}-fields`}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between bg-sand/60 px-5 py-4 text-base/6 font-semibold -outline-offset-4"
        >
          Settings
          <Icon name={open ? "chevron-up" : "chevron-down"} />
        </button>
      </h2>
      <div
        id={`${id}-fields`}
        hidden={!open}
        // A closed panel would hide the field the browser wants to point at.
        onInvalidCapture={() => !open && flushSync(() => setOpen(true))}
        className="border-t border-line/60 bg-cream/50 p-5"
      >
        {children}
      </div>
    </section>
  );
}
