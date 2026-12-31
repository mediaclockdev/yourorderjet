import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { PublishingCard } from "../../_components/publishing-card";
import { HtmlCode } from "../_components/html-code";

export const metadata: Metadata = { title: "Website ordering status" };

export default function Page() {
  return (
    <PublishingCard title="Publish website ordering" next="/setup/shared-mobile-app" tinted>
      <div className="flex items-center gap-4 border-b border-line/50 pb-5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-leaf text-white">
          <Icon name="check" width={20} height={20} tint />
        </span>
        <div className="font-semibold">
          You have successfully created the <HtmlCode>HTML code</HtmlCode>
        </div>
      </div>
      {/* ponytail: always shown, because nothing can check the restaurant's website yet. */}
      <div className="flex items-center gap-4 border-b border-line/50 py-5">
        <Icon name="warning" width={36} height={36} />
        <div>
          <h2 className="font-semibold">It seems the button is not published on your website yet.</h2>
          <p className="mt-1.5 text-neutral-700">
            We&apos;re waiting for your webmaster to add the &quot;See MENU &amp; Order&quot; + &quot;Table
            reservation&quot; buttons to your own website.
          </p>
        </div>
      </div>
      <Link href="/setup/legacy-website" className="mt-6 inline-block text-brand underline underline-offset-4">
        Add ordering to another website
      </Link>
    </PublishingCard>
  );
}
