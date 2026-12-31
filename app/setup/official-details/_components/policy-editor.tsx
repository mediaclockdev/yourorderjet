import { type ReactNode, useRef, useState } from "react";
import { UndoStatus } from "@/components/ui/undo-status";
import { useStepState } from "../../use-step-state";
import { cleanHtml } from "./clean-html";
import { PolicyDialog } from "./policy-dialog";
import { policyText, TextEditor } from "./text-editor";

/** The editor with its sample text and preview. Until it is edited, it follows `sample`. */
export function usePolicyEditor(name: string, label: string, sample: string) {
  const [saved, setSaved] = useStepState<string | null>(`policy.${name}`, null);
  const [version, setVersion] = useState(0);
  const [replaced, setReplaced] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");
  const previewDialog = useRef<HTMLDialogElement>(null);

  function load(html: string | null) {
    setSaved(html);
    setVersion(version + 1);
    setError("");
  }

  return {
    /** Replaces the text with the sample. What was written can be brought back. */
    loadSample() {
      setReplaced(saved);
      load(null);
    },
    /** Says what is wrong when there is no text. */
    check(form: HTMLFormElement) {
      const box = form.querySelector<HTMLElement>("[contenteditable]");
      if (box?.textContent.trim()) return true;
      setError(`Write your ${label.toLowerCase()}, or load the sample text.`);
      box?.focus();
      return false;
    },
    /** `sampleButton` goes on the left, below the editor. */
    render: (sampleButton: ReactNode) => (
      <>
        <TextEditor
          key={`${version} ${sample}`}
          label={label}
          initial={saved ?? sample}
          onChange={(html) => {
            setSaved(html);
            setReplaced(null);
            setError("");
          }}
          error={error}
        />
        <UndoStatus
          message={replaced === null ? undefined : "Your text was replaced with the sample."}
          onUndo={() => {
            load(replaced);
            setReplaced(null);
          }}
        />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {sampleButton}
          <button
            type="button"
            onClick={() => {
              setPreview(cleanHtml(saved ?? sample));
              previewDialog.current?.showModal();
            }}
            className="font-medium underline underline-offset-4"
          >
            Preview
          </button>
        </div>
        <PolicyDialog
          dialogRef={previewDialog}
          title={label}
          action={{ label: "Close", onClick: () => previewDialog.current?.close() }}
        >
          <div
            tabIndex={0}
            role="region"
            aria-label="Preview"
            className={`max-h-[55dvh] overflow-y-auto ${policyText}`}
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        </PolicyDialog>
      </>
    ),
  };
}

export const sampleButtonStyles =
  "rounded-sm border border-neutral-300 px-4 py-2 text-left font-medium hover:bg-sand";
