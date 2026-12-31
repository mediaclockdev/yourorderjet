"use client";

import { useRouter } from "next/navigation";
import { YesNo } from "@/components/ui/yes-no";
import { handwriting } from "../_components/handwriting";
import { PublishingCard } from "../_components/publishing-card";
import { useStepState } from "../use-step-state";

function ButtonsPicture() {
  const button = "rounded-sm px-4 py-3 text-center text-sm/5 font-semibold text-white shadow-[inset_0_-2px_0_rgb(0_0_0/0.25)]";
  const line = "h-1.5 rounded-full bg-neutral-300";
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-6 border-t border-line/50 pt-7">
      <div className="w-[180px]">
        <div aria-hidden className="space-y-3">
          <p className={`bg-brand ${button}`}>See MENU &amp; Order</p>
          <p className={`bg-[#41586f] ${button}`}>Table Reservation</p>
        </div>
        <p className={`mt-4 text-center text-base/6 text-neutral-700 ${handwriting.className}`}>
          Add the buttons to your website
        </p>
      </div>
      <svg aria-hidden viewBox="0 0 96 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="w-[84px] text-neutral-500 max-sm:hidden">
        <path d="M2 28C20 2 58 -2 82 14" strokeLinecap="round" />
        <path d="M87 6l5 17-16-5z" />
      </svg>
      <div aria-hidden className="w-[270px] overflow-hidden rounded-md border-2 border-neutral-300 bg-white">
        <div className="bg-neutral-300 px-3 pt-2 pb-1.5">
          <div className="flex gap-1.5">
            {["bg-[#ee6a5f]", "bg-[#f5bd4f]", "bg-[#61c454]"].map((color) => (
              <span key={color} className={`size-2 rounded-full ${color}`} />
            ))}
          </div>
          <p className="mt-1.5 ml-5 bg-white px-2 text-[10px]/4 text-neutral-500">http://www.restaurant-url.com</p>
        </div>
        <div className="space-y-3 p-3.5">
          <div className="flex items-center gap-3">
            <span className="h-16 w-28 shrink-0 rounded-sm border border-dashed border-neutral-400" />
            <span className="text-base/6 text-neutral-500">RESTAURANT WEBSITE</span>
          </div>
          <div className="grid grid-cols-2 gap-3 bg-neutral-100 p-3">
            {[0, 1].map((column) => (
              <div key={column} className="space-y-1.5">
                <div className={line} />
                <div className={line} />
                <div className={line} />
                <div className={`w-2/3 ${line}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LegacyWebsiteForm() {
  const router = useRouter();
  const [wanted, setWanted] = useStepState("legacyWebsite.wanted", true);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push(wanted ? "/setup/legacy-website/email" : "/setup/shared-mobile-app");
      }}
    >
      <PublishingCard title="Publish website ordering" tinted>
        <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-4">
          {/* Floating stops the browser treating the legend specially, so it lays out as a flex item. */}
          <legend className="float-left max-w-[390px] text-base/6">
            Would you like to take orders &amp; table reservations through an existing website?
          </legend>
          <YesNo
            name="legacy-website"
            value={wanted}
            onChange={setWanted}
          />
        </fieldset>
        {wanted && <ButtonsPicture />}
      </PublishingCard>
    </form>
  );
}
