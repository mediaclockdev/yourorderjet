"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { Icon } from "@/components/ui/icon";

/** The design shows this only on the website step. */
export function StorefrontPreview() {
  if (useSelectedLayoutSegment() !== "website") return null;
  return (
    <button
      type="button"
      disabled
      className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm/6 font-medium tracking-[0.1px] whitespace-nowrap"
    >
      <Icon name="eye" />
      <span className="max-md:sr-only">Storefront Preview</span>
    </button>
  );
}
