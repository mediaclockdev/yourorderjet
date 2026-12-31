"use client";

import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/button";
import { EMAIL_ERROR } from "@/components/ui/use-field-error";
import { useAccountEmail } from "../setup/use-step-state";
import { IconField } from "@/components/ui/icon-field";

export default function LoginForm() {
  const router = useRouter();
  const [, setAccountEmail] = useAccountEmail();

  return (
    <div className="w-full rounded-2xl bg-white">
      {/* post keeps the password out of the URL if this is sent before the page's scripts load. */}
      <form
        method="post"
        onSubmit={(event) => {
          event.preventDefault();
          // ponytail: no backend, so nothing is checked. Sign in here before moving on once there is one.
          setAccountEmail(String(new FormData(event.currentTarget).get("email")));
          router.push("/setup/profile");
        }}
        className="space-y-[18px] p-5 sm:p-7"
      >
        <IconField
          label="Email"
          icon="mail"
          name="email"
          type="email"
          autoComplete="username"
          formatError={EMAIL_ERROR}
        />
        <IconField
          label="Password"
          icon="lock"
          name="password"
          type="password"
          autoComplete="current-password"
        />
        <div className="flex items-center justify-between gap-4 pt-1">
          <ButtonLink variant="link" href="/login/forgot-password" className="text-sm/5! font-normal!">
            Forgot password?
          </ButtonLink>
          <Button type="submit" className="px-6 text-base/5!">
            Login
          </Button>
        </div>
      </form>
      <p className="border-t border-neutral-300 px-5 py-5 text-center">
        <ButtonLink variant="link" href="/signup" className="text-sm/5! font-normal!">
          No account? Sign up here.
        </ButtonLink>
      </p>
    </div>
  );
}
