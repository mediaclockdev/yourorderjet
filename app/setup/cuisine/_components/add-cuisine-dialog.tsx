import { type FormEvent, type RefObject, useLayoutEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** Open it with `dialogRef.current.showModal()`. */
export function AddCuisineDialog({
  dialogRef,
  existing,
  visible,
  onAdd,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  existing: string[];
  visible: string[];
  onAdd: (name: string) => void;
}) {
  const [error, setError] = useState("");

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
          ? "Enter a cuisine name."
          : `${match} is already in the list.${visible.includes(match) ? "" : " Choose Show more to see it."}`,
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
      aria-labelledby="cuisine-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-line/60 p-6 text-ink backdrop:bg-ink/40"
      onClose={(event) => {
        event.currentTarget.querySelector("form")?.reset();
        setError("");
      }}
    >
      <form onSubmit={submit}>
        <h2 id="cuisine-dialog-title" className="font-display text-xl/7 font-bold">
          Add cuisine category
        </h2>
        <TextField
          label="Cuisine name"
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
