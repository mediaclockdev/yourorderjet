"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Switch } from "@/components/ui/switch";
import { useStepState } from "../use-step-state";
import { Surcharges } from "./_components/surcharges";
import { TaxGroups } from "./_components/tax-groups";

export default function Taxation() {
  const router = useRouter();
  const [inclusive, setInclusive] = useStepState("tax.inclusive", true);
  const editor = useRef<HTMLFormElement>(null);

  return (
    <div className="p-4 sm:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-[1_1_20rem]">
          <Eyebrow>Payment methods &amp; taxes</Eyebrow>
          <h1 className="mt-1.5 font-display text-[26px]/8 font-bold">Pricing &amp; Taxes</h1>
          <p className="mt-1 max-w-[620px] text-sm/[22px] text-muted">
            Configure sales tax groups, GST/VAT rates, weekend surcharges, and order-type price
            adjustments.
          </p>
        </div>
        <Button type="submit" form="tax-surcharges" className="px-6 font-medium">
          Save &amp; Continue
          <Icon name="arrow-right-white" />
        </Button>
      </header>

      <Card variant="raised" className="mt-6 border-line/60 p-4 sm:p-6 sm:pb-8">
        <h2 className="text-xl/7 font-bold">Tax Settings &amp; Tax Groups</h2>
        <div className="mt-6 border-b border-line/50 pb-6">
          <Switch label="All menu prices include tax (GST/VAT)" checked={inclusive} onChange={setInclusive} />
        </div>
        <TaxGroups editorRef={editor} />
        <form
          id="tax-surcharges"
          onSubmit={(event) => {
            event.preventDefault();
            // Also saves a tax group that is being edited, and stays here if it is invalid.
            editor.current?.requestSubmit();
            if (!editor.current) router.push("/setup/payment-methods");
          }}
        >
          <Surcharges />
        </form>
      </Card>
    </div>
  );
}
