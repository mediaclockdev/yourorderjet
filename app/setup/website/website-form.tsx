"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { YesNo } from "@/components/ui/yes-no";
import { DOMAIN_PATTERN, useWebsite } from "../use-step-state";

export default function WebsiteForm() {
  const router = useRouter();
  const { hasDomain, setHasDomain, domain, setDomain } = useWebsite();

  return (
    <Card variant="raised" className="mx-4 my-6 max-w-lg border-line/50 sm:mx-auto lg:my-12">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          router.push("/setup/cuisine");
        }}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line/40 px-4 py-4 sm:px-6">
          <h1 className="font-display text-xl/7 font-bold">Restaurant website</h1>
          <Button type="submit" className="rounded-2xl px-6 py-2 font-medium">
            Next
          </Button>
        </div>

        <div className="space-y-5 px-4 py-6 sm:px-6">
          <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            {/* Floating stops the browser treating the legend specially, so it lays out as a flex item. */}
            <legend className="float-left text-sm/[22px] font-medium">
              Do you have a www. website domain name?
            </legend>
            <YesNo name="has-domain" value={hasDomain} onChange={setHasDomain} />
          </fieldset>

          {hasDomain && (
            <label className="flex h-11 overflow-hidden rounded-2xl border border-line outline-offset-2 outline-brand has-focus-visible:outline-2">
              <span className="sr-only">Website domain name</span>
              <span className="grid place-items-center border-r border-line bg-sand/60 px-3.5 font-mono text-xs/4 font-semibold text-muted">
                www.
              </span>
              <input
                name="domain"
                inputMode="url"
                autoCapitalize="none"
                spellCheck={false}
                required
                pattern={DOMAIN_PATTERN}
                title="Enter a domain without www., such as yourorderjet.com.au"
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                className="min-w-0 flex-1 px-3.5 text-sm/[22px] font-medium outline-none"
              />
            </label>
          )}
        </div>
      </form>
    </Card>
  );
}
