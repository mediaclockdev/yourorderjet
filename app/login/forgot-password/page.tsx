import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import ForgotPasswordForm from "./forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset the password of your Your Order Jet account.",
};

export default function Page() {
  return (
    <div className="w-full rounded-2xl bg-white">
      <div className="flex items-center gap-2 border-b border-neutral-300 px-5 py-4 sm:px-7">
        <Link
          href="/login"
          aria-label="Back to login"
          className="-ml-2 grid size-10 shrink-0 place-items-center rounded-full hover:bg-sand"
        >
          <Icon name="arrow-left" width={22} height={33} />
        </Link>
        <h1 className="font-sans text-lg/7 font-semibold">Forgot password</h1>
      </div>
      <ForgotPasswordForm />
    </div>
  );
}
