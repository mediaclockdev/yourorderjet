import { type ChangeEvent, useState } from "react";

/**
 * Previews a chosen image locally. Nothing is uploaded.
 * ponytail: replaced previews stay in memory until a reload, because Undo may bring them back.
 */
export function useImagePreview(setUrl: (url: string) => void, allowed: RegExp, message: string) {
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
      setUrl(next);
      setError("");
    } catch {
      URL.revokeObjectURL(next);
      setError(message);
    }
  }

  return { error, onChange };
}
