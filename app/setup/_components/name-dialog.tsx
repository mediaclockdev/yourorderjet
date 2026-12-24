import { type FormEvent, type RefObject, useId, useLayoutEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** Asks for a new, unique name. Open it with `dialogRef.current.showModal()`. */
export function NameDialog({
  dialogRef,
  title,
  label,
  existing,
  hint,
  onAdd,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  label: string;
  existing: string[];
  /** Extra help when the name is already taken. */
  hint?: (name: string) => string;
  onAdd: (name: string) => void;
}) {
  const [error, setError] = useState("");
  const titleId = useId();

  // Next.js keeps this page mounted but hidden after navigation, so close the modal on the way out.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, [dialogRef]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("name")).trim().replace(/\s+/g, " ");
    const match = existing.find((n) => n.toLowerCase() === name.toLowerCase());
    if (!name || match) {
      setError(
        !match
          ? `Enter a ${label.toLowerCase()}.`
          : `${match} is already in the list. ${hint?.(match) ?? ""}`.trim(),
      );
      event.currentTarget.querySelector("input")?.focus();
      return;
    }
    onAdd(name);
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-line/60 p-6 text-ink backdrop:bg-ink/40"
      onClose={(event) => {
        event.currentTarget.querySelector("form")?.reset();
        setError("");
      }}
    >
      <form onSubmit={submit}>
        <h2 id={titleId} className="font-display text-xl/7 font-bold">
          {title}
        </h2>
        <TextField
          label={label}
          variant="outline"
          name="name"
          required
          maxLength={40}
          autoComplete="off"
          error={error}
          onChange={() => setError("")}
          className="mt-4"
        />
        <div className="mt-5 flex justify-end gap-2.5">
          <Button variant="outline" onClick={() => dialogRef.current?.close()}>
            Cancel
          </Button>
          <Button type="submit">Add</Button>
        </div>
      </form>
    </dialog>
  );
}
