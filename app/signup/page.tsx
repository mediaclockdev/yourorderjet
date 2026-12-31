import type { Metadata } from "next";
import { SetupShell } from "../setup/_components/setup-shell";
import SignupForm from "./signup-form";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Get access to Your Order Jet and set up online ordering for your restaurant.",
};

export default function Page() {
  return (
    <>
      {/* Only a backdrop: inert keeps it from being clicked, focused or read out. */}
      <div inert>
        <SetupShell />
      </div>
      <main className="fixed inset-0 overflow-y-auto bg-ink/45">
        <div className="grid min-h-full place-items-center p-4">
          <section className="w-full max-w-[638px] rounded-3xl border border-line/60 bg-white px-5 pt-7 pb-8 sm:px-7 sm:pb-14">
            <h1 className="text-lg/7 font-semibold">Get access now</h1>
            <SignupForm />
          </section>
        </div>
      </main>
    </>
  );
}
