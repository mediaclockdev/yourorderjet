import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountConfirmation, AccountConfirmationFromLink } from "./account-confirmation";

export const metadata: Metadata = { title: "Account Confirmation" };

export default function Page() {
  return (
    <Suspense fallback={<AccountConfirmation validated={false} />}>
      <AccountConfirmationFromLink />
    </Suspense>
  );
}
