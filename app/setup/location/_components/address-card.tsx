import { type Ref, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NOT_BLANK, TextField } from "@/components/ui/text-field";
import { useRestaurantAddress } from "../../use-step-state";

export function AddressCard({ ref }: { ref: Ref<HTMLElement> }) {
  const [address, setAddress] = useRestaurantAddress();
  const [editing, setEditing] = useState(false);
  const changeAddress = useRef<HTMLButtonElement>(null);
  const addressForm = useRef<HTMLFormElement>(null);

  function closeEditor() {
    flushSync(() => setEditing(false));
    changeAddress.current?.focus();
  }

  return (
    <Card
      ref={ref}
      variant="floating"
      aria-labelledby="location-heading"
      className="absolute inset-x-4 top-[74px] mx-auto max-w-lg overflow-hidden border-line/50 @min-[928px]:top-10"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="max-w-[328px]">
          <h1 id="location-heading" className="font-display text-xl/7 font-semibold">
            Let your customers know your exact location.
          </h1>
          <p className="mt-0.5 text-xs/4 font-medium tracking-[0.2px] break-words text-muted">{address}</p>
        </div>
        <ButtonLink
          href="/setup/website"
          // Next also saves an open address edit, and stays here if it is blank.
          onNavigate={(event) => {
            if (!addressForm.current) return;
            if (addressForm.current.reportValidity()) addressForm.current.requestSubmit();
            else event.preventDefault();
          }}
        >
          Next
        </ButtonLink>
      </div>
      <div className="flex items-center gap-3 border-t border-line/40 bg-sand/60 px-5 py-3">
        {editing ? (
          <form
            ref={addressForm}
            onSubmit={(event) => {
              event.preventDefault();
              setAddress(String(new FormData(event.currentTarget).get("address")).trim());
              closeEditor();
            }}
            onKeyDown={(event) => event.key === "Escape" && closeEditor()}
            className="flex flex-1 flex-wrap items-end justify-end gap-2"
          >
            <TextField
              label="Restaurant address"
              variant="compact"
              name="address"
              defaultValue={address}
              required
              pattern={NOT_BLANK}
              title="Enter your restaurant address"
              autoComplete="street-address"
              autoFocus
              className="min-w-0 flex-[1_0_100%]"
            />
            <Button variant="ghost" onClick={closeEditor}>
              Cancel
            </Button>
            <Button type="submit" className="py-2">
              Save
            </Button>
          </form>
        ) : (
          <>
            <p className="flex w-[110px] shrink-0 items-center gap-1.5 font-mono text-xs/4 font-medium tracking-[0.2px] text-muted">
              <span className="size-2 shrink-0 rounded-full bg-leaf" />
              <span className="w-min">Pin confirmed</span>
            </p>
            <button
              ref={changeAddress}
              type="button"
              onClick={() => setEditing(true)}
              className="flex-1 rounded-2xl px-2 text-sm/5 font-medium tracking-[0.1px] text-leaf sm:px-8"
            >
              Do you want to change your restaurant address?
            </button>
          </>
        )}
      </div>
    </Card>
  );
}
