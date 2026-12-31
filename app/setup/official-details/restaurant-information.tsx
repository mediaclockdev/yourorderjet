"use client";

import { useRouter } from "next/navigation";
import { type ComponentProps, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { IconField, IconSelect } from "@/components/ui/icon-field";
import { NOT_BLANK } from "@/components/ui/text-field";
import { useStepState } from "../use-step-state";
import { PublishingCard } from "../_components/publishing-card";
import { AgreementNote } from "./_components/agreement-note";

const states: Record<string, string[]> = {
  Australia: [
    "Australian Capital Territory",
    "New South Wales",
    "Northern Territory",
    "Queensland",
    "South Australia",
    "Tasmania",
    "Victoria",
    "Western Australia",
  ],
  "New Zealand": [
    "Auckland",
    "Bay of Plenty",
    "Canterbury",
    "Gisborne",
    "Hawke's Bay",
    "Manawatū-Whanganui",
    "Marlborough",
    "Nelson",
    "Northland",
    "Otago",
    "Southland",
    "Taranaki",
    "Tasman",
    "Waikato",
    "Wellington",
    "West Coast",
  ],
};

function DetailField(props: ComponentProps<typeof IconField> & { name: string }) {
  const [value, setValue] = useStepState(`official.${props.name}`, "");
  return <IconField value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" {...props} />;
}

export default function RestaurantInformation() {
  const router = useRouter();
  const [country, setCountry] = useStepState("official.country", "Australia");
  const [state, setState] = useStepState("official.state", "");
  const [more, setMore] = useState(false);
  const extra = useRef<HTMLDivElement>(null);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/setup/official-details/terms");
      }}
    >
      <PublishingCard title="Your Restaurant Information">
        <p>Please fill in all of the boxes below.</p>
        <h2 className="mt-3 font-semibold">This restaurant is registered as:</h2>
        <div className="mt-5 space-y-[18px]">
          <DetailField label="Restaurant Legal Entity Name" icon="building" name="legal-name" pattern={NOT_BLANK} />
          <DetailField label="Company Legal Entity Address" icon="place" name="address" pattern={NOT_BLANK} />
          <div className="grid grid-cols-[3fr_2fr] sm:grid-cols-[309fr_262fr]">
            <DetailField label="City" icon="city-map" name="city" pattern={NOT_BLANK} boxClassName="rounded-r-none" />
            <DetailField
              label="Zip code"
              name="zip"
              inputMode="numeric"
              pattern="\d{4}"
              formatError="Enter a 4-digit zip code, such as 3182."
              boxClassName="rounded-l-none border-l-0"
            />
          </div>
          <IconSelect
            label="Country"
            icon="globe"
            name="country"
            options={Object.keys(states)}
            value={country}
            onChange={(next) => {
              setCountry(next);
              setState("");
            }}
          />
          <IconSelect
            label="State"
            icon="globe"
            name="state"
            options={states[country] ?? []}
            value={state}
            onChange={setState}
          />
          <DetailField
            label="Phone"
            icon="phone"
            name="phone"
            type="tel"
            pattern="\s*\+?([\s\(\)\-]*\d){8,15}\s*"
            formatError="Enter a valid phone number, such as +61 400 000 000."
          />
          <DetailField label="Tax ID Number" icon="tax-file" name="tax-id" required={false} />
        </div>
        <div className="mt-5 border-b border-line/50 pb-5">
          <AgreementNote entity="herein" />
        </div>
        <div ref={extra} className="mt-5 space-y-[18px]">
          {more ? (
            <>
              <DetailField label="Company Registration Number" icon="verified" name="registration" required={false} />
              <DetailField label="Data Protection Officer" icon="person" name="officer" required={false} />
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                flushSync(() => setMore(true));
                extra.current?.querySelector("input")?.focus();
              }}
              className="font-semibold underline underline-offset-2"
            >
              Additional info if required by local law
            </button>
          )}
        </div>
      </PublishingCard>
    </form>
  );
}
