import { type ChangeEvent, useState } from "react";
import { useStepState } from "../../use-step-state";

/** Previews a chosen image locally. Nothing is uploaded. */
export function useImagePreview(key: string, allowed: RegExp, message: string) {
  const [url, setUrl] = useStepState<string | undefined>(key, undefined);
  const [error, setError] = useState("");

  async function onChange({ currentTarget: input }: ChangeEvent<HTMLInputElement>) {
    const file = input.files?.[0];
    input.value = ""; // so picking the same file again still fires a change
    if (!file) return;

    const next = URL.createObjectURL(file);
    try {
      if (!allowed.test(file.type)) throw new Error("Unsupported type");
      // The type only reflects the extension, so check that the file really decodes.
      const image = document.createElement("img");
      image.src = next;
      await image.decode();
      // Revoke on replace only: the preview must outlive this page when the user moves between steps.
      if (url) URL.revokeObjectURL(url);
      setUrl(next);
      setError("");
    } catch {
      URL.revokeObjectURL(next);
      setError(message);
    }
  }

  return { url, error, onChange };
}
