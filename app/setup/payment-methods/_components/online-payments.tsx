import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";

const benefits = [
  "Accept Visa, Mastercard, AMEX, Apple Pay, Google Pay",
  "Funds deposited directly to your bank account (2-day rolling payouts)",
  "Industry-standard processing fees apply (1.75% + $0.30 per transaction)",
];

export function OnlinePayments() {
  const [tried, setTried] = useState(false);

  return (
    <Card variant="raised" aria-labelledby="online-payments" className="min-w-0 border-line/60 p-4 sm:p-6">
      <h2 id="online-payments" className="text-xl/7 font-bold">
        Online Payments
      </h2>
      <p className="mt-4 flex items-center gap-2 text-xl/7 font-bold tracking-tight">
        <Icon name="stripe" width={24} height={24} />
        stripe
      </p>
      <p className="mt-1.5 text-xs/4 font-medium tracking-[0.2px] text-muted">
        Credit &amp; Debit Cards, Apple Pay, Google Pay, Bank Transfers
      </p>

      <div className="mt-5 rounded-3xl border border-line/60 bg-sand/60 p-4 sm:p-5">
        <p className="text-sm/[22px] font-medium">
          Connect your Stripe account to accept card payments online and receive direct payouts.
        </p>
        <p className="mt-3 w-fit rounded-full border border-line/60 bg-track px-3 py-1 text-xs/4 font-medium tracking-[0.2px] text-muted">
          Not Connected
        </p>
        {/* ponytail: there is no backend to start Stripe's sign-in, so this says so. Redirect here once there is. */}
        <Button onClick={() => setTried(true)} className="mt-4 w-full font-medium!">
          <Icon name="link" height={16} />
          Connect with Stripe
          <Icon name="arrow-right-white" className="-my-0.5" />
        </Button>
        <p role="status" className="text-xs/4 font-medium text-brand not-empty:mt-3">
          {tried && "Connecting to Stripe isn't available yet. Your account has not been connected."}
        </p>
        <p className="mt-3 text-xs/4 font-medium tracking-[0.2px] text-muted">
          You will be redirected to Stripe to securely connect or create your account.
        </p>
      </div>

      <ul className="mt-5 space-y-3 border-t border-line/50 pt-4 text-xs/4 font-medium tracking-[0.2px]">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2.5">
            <Icon name="check" height={16} />
            {benefit}
          </li>
        ))}
      </ul>
    </Card>
  );
}
