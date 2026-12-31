"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { EMAIL_ERROR } from "@/components/ui/use-field-error";
import { IconField } from "@/components/ui/icon-field";

export default function ForgotPasswordForm() {
  const [tried, setTried] = useState(false);

  return (
    <form
      method="post"
      onChange={() => setTried(false)}
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
      }}
      className="px-5 py-7 sm:px-7"
    >
      <p className="mb-5 text-sm/5 text-neutral-700">
        Please enter your email address if you forgot your password.
      </p>
      <IconField
        label="Email"
        icon="building"
        name="email"
        type="email"
        autoComplete="email"
        formatError={EMAIL_ERROR}
      />
      {/* ponytail: there is no backend to send the email, so this says so. Call it here once there is. */}
      <Button type="submit" className="mt-5 h-12 w-full rounded-2xl! font-sans text-base!">
        Reset password
        <Icon name="arrow-right-white" className="ml-1" />
      </Button>
      <p role="status" className="text-sm/5 text-brand not-empty:mt-3">
        {tried && "Password reset isn't available yet. No email has been sent."}
      </p>
    </form>
  );
}
