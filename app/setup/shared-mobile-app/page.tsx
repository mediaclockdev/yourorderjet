import type { Metadata } from "next";
import { PublishingCard } from "../_components/publishing-card";
import { AppPhone } from "./_components/app-phone";

export const metadata: Metadata = { title: "Shared mobile app" };

export default function Page() {
  return (
    <PublishingCard title="Shared mobile app" next="/setup/shared-mobile-app/review" tinted>
      <div
        role="img"
        aria-label="Your restaurant on the map in the shared app"
        className="relative mt-1 flex justify-center border-b border-line/50"
      >
        <AppPhone />
        <svg
          viewBox="0 0 80 40"
          fill="none"
          stroke="#e8953a"
          strokeWidth="2"
          strokeLinejoin="round"
          className="absolute top-[94px] right-[calc(50%+106px)] w-[76px] max-sm:hidden"
        >
          <path d="M3 4C8 24 30 31 62 29" strokeLinecap="round" />
          <path d="M62 21l15 8-14 9z" />
        </svg>
      </div>
      <div className="mt-6 text-center">
        <h2 className="text-base/6 font-semibold">Be part of our virtual food court</h2>
        <p className="mx-auto mt-1.5 max-w-[470px] text-neutral-700">
          The app relies on our curated selection of restaurants that share the same ordering values
        </p>
      </div>
      <p className="mt-6 rounded-sm border-l-[3px] border-[#5b83d6] bg-[#e9edf7] px-4 py-3">
        Your referred clients will only see you when they start the app
      </p>
    </PublishingCard>
  );
}
