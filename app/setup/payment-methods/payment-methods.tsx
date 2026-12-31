"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { CashPayments } from "./_components/cash-payments";
import { OnlinePayments } from "./_components/online-payments";

export default function PaymentMethods() {
  const router = useRouter();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/setup/order-taking-app");
      }}
      className="p-4 sm:p-8"
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-[1_1_20rem]">
          <Eyebrow>Payment methods &amp; taxes</Eyebrow>
          <h1 className="mt-1.5 font-display text-[26px]/8 font-bold">Payment Methods</h1>
          <p className="mt-1 max-w-[620px] text-sm/[22px] text-muted">
            Set up how your customers can pay for orders. Connect online payments via Stripe or
            configure cash options.
          </p>
        </div>
        <Button type="submit" className="px-6 font-medium">
          Save &amp; Continue
          <Icon name="arrow-right-white" />
        </Button>
      </header>

      <div className="mt-6 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <OnlinePayments />
        <CashPayments />
      </div>
    </form>
  );
}
