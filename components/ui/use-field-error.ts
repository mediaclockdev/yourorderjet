import { type FocusEvent, type FormEvent, useState } from "react";

type Field = HTMLInputElement | HTMLSelectElement;

/** Shows a field's error beside it instead of in the browser's pop-up. Spread `handlers` on the input. */
export function useFieldError(label: string, formatError = "") {
  const [error, setError] = useState("");
  const handlers = {
    onChange: () => setError(""),
    onBlur: ({ currentTarget: input }: FocusEvent<Field>) => {
      if (input.value.trim() && !input.validity.valid) setError(formatError);
    },
    onInvalid: (event: FormEvent<Field>) => {
      event.preventDefault();
      const input = event.currentTarget;
      setError(input.value.trim() ? formatError : `${input instanceof HTMLSelectElement ? "Choose" : "Enter"} your ${label.toLowerCase()}.`);
      // Cancelling the pop-up also cancels the move to the first wrong field.
      if (input.form?.querySelector(":is(input, select):invalid") === input) input.focus();
    },
  };
  return { error, handlers };
}

export const EMAIL_ERROR = "Enter a valid email address, such as name@example.com.";
