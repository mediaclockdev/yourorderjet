"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { useAccountEmail } from "../use-step-state";

// ponytail: anyone can type ?validated=1, so it only stands in for the emailed link. Ask the backend once there is one.
export function AccountConfirmationFromLink() {
  return <AccountConfirmation validated={useSearchParams().get("validated") === "1"} />;
}

export function AccountConfirmation({ validated }: { validated: boolean }) {
  const router = useRouter();
  const [email] = useAccountEmail();
  const [tried, setTried] = useState(false);

  const saveButton = (className: string) => (
    <Button disabled={!validated} onClick={() => router.push("/setup/pickup")} className={className}>
      Save &amp; Continue
      <Icon name="arrow-right-white" />
    </Button>
  );

  return (
    <div className="p-4 sm:p-8">
      <header className="flex flex-col items-start justify-between gap-4 border-b border-line/30 pb-6 md:flex-row md:items-center">
        <div>
          <Eyebrow>Step 5 of 5 · Restaurant basics</Eyebrow>
          <h1 className="mt-1 font-display text-4xl/11 font-bold tracking-[-0.23px] [font-feature-settings:'liga']">Account Confirmation</h1>
          <p className="mt-1 text-sm/[22px] text-muted">Please validate your email address</p>
        </div>
        {saveButton("max-md:hidden")}
      </header>

      <Card className="mt-6 flex flex-col items-start justify-between gap-6 border-line/40 p-5 sm:flex-row md:p-6">
        <div className="min-w-0 max-w-[480px] text-sm/[22px]">
          <h2 className="font-medium">Please validate your email address</h2>
          <p className="mt-5">
            A moment ago we have sent you an email to{" "}
            <strong className="block font-semibold wrap-anywhere">{email || "your email address"}</strong>
            Please click on the link in order to validate your email address. If you don&apos;t see it
            please check your spam folder. In case you find the email in spam folder, please mark the
            email as &apos;safe&apos;.
          </p>
          {!validated && (
            <>
              {/* ponytail: there is no backend to send the email, so this says so. Call it here once there is. */}
              <Button onClick={() => setTried(true)} className="mt-5">
                Resend verification email
                <Icon name="arrow-right-white" />
              </Button>
              <p role="status" className="text-brand not-empty:mt-3">
                {tried && "Resending isn't available yet. No email has been sent."}
              </p>
            </>
          )}
        </div>
        <p
          className={`flex size-36 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl text-center text-sm/[22px] font-semibold text-white ${
            validated ? "bg-[#76c06a]" : "bg-[#df5b52]"
          }`}
        >
          <Icon name={validated ? "face-happy" : "face-sad"} width={76} height={76} />
          <span className="max-w-20">{validated ? "Validated" : "Not yet validated"}</span>
        </p>
      </Card>

      {/* On phones the button follows the details instead of sitting above them. */}
      {saveButton("mt-6 w-full md:hidden")}
    </div>
  );
}
