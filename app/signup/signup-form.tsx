"use client";

import { useRouter } from "next/navigation";
import { type ComponentProps, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PasswordToggle } from "@/components/ui/password-toggle";
import { NOT_BLANK, TextField } from "@/components/ui/text-field";
import { EMAIL_ERROR, useFieldError } from "@/components/ui/use-field-error";
import { useAccountEmail } from "../setup/use-step-state";

function SignupField({
  formatError,
  ...props
}: ComponentProps<typeof TextField> & { formatError?: string }) {
  const { error, handlers } = useFieldError(props.label, formatError);
  return <TextField required error={error} {...handlers} {...props} />;
}

function PasswordField(props: ComponentProps<typeof SignupField>) {
  const [shown, setShown] = useState(false);
  return (
    <SignupField
      {...props}
      type={shown ? "text" : "password"}
      inputClassName="pr-12"
      trailing={
        <PasswordToggle shown={shown} onClick={() => setShown(!shown)} className="absolute right-0 bottom-0 h-11!" />
      }
    />
  );
}

export default function SignupForm() {
  const router = useRouter();
  const [, setAccountEmail] = useAccountEmail();

  return (
    // post keeps the password out of the URL if this is sent before the page's scripts load.
    <form
      method="post"
      onSubmit={(event) => {
        event.preventDefault();
        // ponytail: no backend, so no account is made. Create it here before moving on once there is one.
        setAccountEmail(String(new FormData(event.currentTarget).get("email")));
        router.push("/setup/profile");
      }}
      className="mt-5 grid gap-x-4 gap-y-5 sm:grid-cols-2"
    >
      <SignupField
        label="Restaurant Name"
        name="restaurant"
        autoComplete="organization"
        placeholder="Your Order Jet"
        pattern={NOT_BLANK}
        className="sm:col-span-2"
      />
      <SignupField
        label="Email Id"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="hello@yourorderjet.order.au"
        formatError={EMAIL_ERROR}
        className="sm:col-span-2"
      />
      <SignupField label="First Name" name="first-name" autoComplete="given-name" placeholder="John" pattern={NOT_BLANK} />
      <SignupField label="Last Name" name="last-name" autoComplete="family-name" placeholder="Doe" pattern={NOT_BLANK} />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="new-password"
        placeholder="********"
        className="sm:col-span-2"
      />
      <Button type="submit" className="h-12 rounded-2xl! text-base! sm:col-span-2">
        Agree and Continue
        <Icon name="arrow-right-white" className="ml-1" />
      </Button>
    </form>
  );
}
