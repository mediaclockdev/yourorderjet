"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";
import { YesNo } from "@/components/ui/yes-no";
import { useStepState } from "../use-step-state";
import { PublishingCard } from "./publishing-card";

/** A Publishing screen that offers something: a required Yes or No, then its benefits beside a picture. */
export function OfferQuestion({
  name,
  title,
  question,
  benefits,
  picture,
  next,
}: {
  name: string;
  title: string;
  question: string;
  benefits: string[];
  picture: ReactNode;
  /** Leave out on the last step that has a screen. */
  next?: string;
}) {
  const router = useRouter();
  const [answer, setAnswer] = useStepState<boolean | undefined>(`${name}.interested`, undefined);
  const [finished, setFinished] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (next) router.push(next);
        else setFinished(true);
      }}
    >
      <PublishingCard title={title} tinted>
        {/* ponytail: Payments, the next section, has no screen yet. Pass its address as `next` once it does. */}
        <p role="status" className="font-medium text-brand not-empty:mb-4">
          {finished && "The next section, Payments, isn't available yet."}
        </p>
        <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-4">
          {/* Floating stops the browser treating the legend specially, so it lays out as a flex item. */}
          <legend className="float-left max-w-[360px] text-base/6">{question}</legend>
          <YesNo
            name={name}
            required
            value={answer}
            onChange={(value) => {
              setFinished(false);
              setAnswer(value);
            }}
          />
        </fieldset>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line/50 pt-6">
          <ul className="flex-[1_1_15rem] space-y-2.5 text-base/6 text-neutral-700">
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          {picture}
        </div>
      </PublishingCard>
    </form>
  );
}
