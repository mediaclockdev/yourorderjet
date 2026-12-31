import type { Metadata } from "next";
import { PublishingCard } from "../../_components/publishing-card";
import { AppPhone } from "../_components/app-phone";

export const metadata: Metadata = { title: "Restaurant in review" };

const requirements = [
  "you have the order button published on the website",
  "you have inserted your menu",
  "the restaurant order taking app has good internet connectivity (>90%)",
];

// ponytail: always "in review", because there is no backend to send the restaurant for review or to approve it.
export default function Page() {
  return (
    <PublishingCard title={'Restaurant "in review"'} next="/setup/branded-mobile-app" tinted>
      <p className="rounded-sm border-l-[3px] border-[#e9bf3e] bg-[#fbf6df] px-4 py-3">
        Your restaurant is marked as <strong className="font-semibold">&quot;in review&quot;</strong>.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-7">
        <div className="flex-[1_1_15rem] text-neutral-700">
          <p>In order to pass this manual review by our specialist make sure that:</p>
          <ul className="mt-3 space-y-1.5">
            {requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </div>
        <div role="img" aria-label="Your restaurant in the shared app, marked in review" className="relative mx-auto pt-2">
          <span className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#f3cd4b] px-2.5 py-0.5 text-[10px]/4 font-bold whitespace-nowrap">
            IN REVIEW
          </span>
          <div className="flex size-[216px] items-end justify-center overflow-hidden rounded-full bg-neutral-200">
            <AppPhone review />
          </div>
        </div>
      </div>
    </PublishingCard>
  );
}
