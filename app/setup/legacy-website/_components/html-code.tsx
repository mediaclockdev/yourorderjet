"use client";

import { type ReactNode, useRef } from "react";
import { CopyLink } from "../../_components/copy-link";
import { ORDER_LINK, RESERVATION_LINK } from "../../_components/share-links";
import { PolicyDialog } from "../../official-details/_components/policy-dialog";

const button = (link: string, color: string, text: string) =>
  `<a href="${link}" style="display:inline-block;margin:4px;padding:12px 20px;border-radius:4px;background:${color};color:#fff;font-weight:600;text-decoration:none">${text}</a>`;

/** What a webmaster pastes into the restaurant's own website. */
export const HTML_CODE = [
  button(ORDER_LINK, "#9b2f00", "See MENU &amp; Order"),
  button(RESERVATION_LINK, "#41586f", "Table Reservation"),
].join("\n");

/** Text that opens the code and how to use it. */
export function HtmlCode({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="inline text-left font-semibold text-brand underline underline-offset-4"
      >
        {children}
      </button>
      <PolicyDialog
        dialogRef={dialog}
        title="HTML code"
        action={{ label: "Close", onClick: () => dialog.current?.close() }}
      >
        <ol className="mb-5 list-decimal space-y-1 pl-5">
          <li>Copy the code below.</li>
          <li>Paste it into your website&apos;s HTML, near the top of the main page.</li>
          <li>Publish your website, then try both buttons.</li>
        </ol>
        <pre
          tabIndex={0}
          role="region"
          aria-label="Code preview"
          className="mb-5 max-h-48 overflow-y-auto rounded-sm border border-neutral-300 bg-neutral-50 p-3 font-mono text-xs/5 whitespace-pre-wrap wrap-anywhere"
        >
          {HTML_CODE}
        </pre>
        <CopyLink label="Button code" link={HTML_CODE} />
      </PolicyDialog>
    </>
  );
}
