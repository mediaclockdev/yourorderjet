"use client";

import { useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";

/** A link or code that can be selected or copied, but not changed. `compact` has only an icon on its button. */
export function CopyLink({ label, link, compact = false }: { label: string; link: string; compact?: boolean }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  async function copy() {
    setMessage("");
    try {
      await navigator.clipboard.writeText(link);
      setMessage("Copied.");
    } catch {
      // Browsers block copying on pages without https, and when permission is refused.
      input.current?.select();
      setMessage("Your browser blocked copying. It is selected, so you can copy it yourself.");
    }
  }

  return (
    <div>
      <label htmlFor={id} className={compact ? "sr-only" : "block font-semibold"}>
        {label}
      </label>
      <div className={`flex h-11 rounded-sm border border-neutral-300 bg-white ${compact ? "" : "mt-2"}`}>
        <input
          ref={input}
          id={id}
          readOnly
          value={link}
          onFocus={(event) => event.target.select()}
          className="min-w-0 flex-1 truncate rounded-l-sm px-4 text-sm text-neutral-700"
        />
        <button
          type="button"
          aria-label={`Copy ${label}`}
          onClick={copy}
          className={`flex shrink-0 items-center gap-2 rounded-r-sm font-medium ${
            compact
              ? "w-12 justify-center border-l border-neutral-300 bg-neutral-50 hover:bg-sand"
              : "-my-px -mr-px bg-brand px-5 text-white hover:bg-[#822700]"
          }`}
        >
          <Icon name="copy" width={18} height={18} tint />
          {!compact && "Copy"}
        </button>
      </div>
      <p role="status" className="text-xs/4 font-medium text-muted not-empty:mt-1.5">
        {message}
      </p>
    </div>
  );
}
