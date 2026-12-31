"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { useStepState } from "../use-step-state";
import { OfferCard } from "./_components/offer-card";
import { PickupDetails } from "./_components/pickup-details";

export default function PickupForm() {
  const router = useRouter();
  const [offered, setOffered] = useStepState("pickup.offered", true);
  const [handoff, setHandoff] = useStepState("pickup.handoff", ["Counter"]);
  const [handoffError, setHandoffError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (offered && !handoff.length) {
      setHandoffError("Choose at least one handoff option.");
      event.currentTarget.querySelector<HTMLInputElement>("[name=handoff]")?.focus();
      return;
    }
    router.push("/setup/table-reservation");
  }

  return (
    <form onSubmit={submit} className="flex min-h-full flex-col p-4 sm:p-8 lg:px-12">
      <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <div>
          <Eyebrow>Services &amp; opening hours · Pickup</Eyebrow>
          <h1
            id="pickup-heading"
            className="mt-1.5 font-display text-4xl/11 font-bold tracking-[-0.23px] [font-feature-settings:'liga']"
          >
            Do you offer pickup from your location?
          </h1>
          <p className="mt-2 text-sm/[22px] text-muted">
            Let customers order online and collect their food directly from Your Order Jet
          </p>
        </div>
        <p
          role="status"
          className="flex items-center gap-2 rounded-full border border-line/50 bg-sand px-3.5 py-2 font-mono text-xs/4 font-semibold tracking-[0.2px]"
        >
          <span className={`size-2 rounded-full ${offered ? "bg-leaf" : "border border-outline"}`} />
          {offered ? "Pickup enabled" : "Pickup disabled"}
        </p>
      </header>

      <fieldset aria-labelledby="pickup-heading" className="mt-8 grid min-w-0 gap-4 md:grid-cols-2">
        <OfferCard
          name="offers-pickup"
          value="yes"
          checked={offered}
          onSelect={() => setOffered(true)}
          icon="bag"
          iconClassName="bg-brand-soft"
          title="Yes, offer pickup"
          description="Customers can place pickup orders and collect them from your counter or curbside."
        />
        <OfferCard
          name="offers-pickup"
          value="no"
          checked={!offered}
          onSelect={() => setOffered(false)}
          icon="block"
          iconClassName="bg-track"
          title="No, pickup not available"
          description="Hide pickup from your storefront and accept only your other enabled order types."
        />
      </fieldset>

      {offered && (
        <PickupDetails
          handoff={handoff}
          onHandoffChange={(next) => {
            setHandoff(next);
            setHandoffError("");
          }}
          handoffError={handoffError}
        />
      )}

      <div className="mt-auto pt-8">
        <div className="flex items-center justify-between gap-3 border-t border-line/50 pt-6">
          <ButtonLink href="/setup/account-confirmation" variant="outline" className="inline-flex shrink-0 items-center gap-2 py-3 font-medium!">
            <Icon name="arrow-left" className="-my-0.5" />
            Back
          </ButtonLink>
          <Button type="submit" className="px-4 font-medium sm:px-6">
            Save &amp; Continue
            <Icon name="arrow-right-white" />
          </Button>
        </div>
      </div>
    </form>
  );
}
