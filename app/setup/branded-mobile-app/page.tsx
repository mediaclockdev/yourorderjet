import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { OfferQuestion } from "../_components/offer-question";

export const metadata: Metadata = { title: "Branded mobile app" };

function AppIcon({ name, className, children }: { name: string; className: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1 text-[10px]/3 font-medium text-white">
      <span className={`grid size-12 place-items-center rounded-xl ${className}`}>{children}</span>
      {name}
    </div>
  );
}

/** A phone's home screen seen through a circle, with the restaurant's app in the middle. */
function HomeScreen() {
  return (
    <div
      role="img"
      aria-label="The restaurant's own app on a phone's home screen"
      className="mx-auto grid size-[164px] shrink-0 place-content-center overflow-hidden rounded-full border-4 border-white bg-linear-to-br from-[#2f6f8f] via-[#4a5a9a] to-[#a5529a] shadow-md"
    >
      <div className="grid w-[190px] shrink-0 grid-cols-3 gap-y-3">
        <span />
        <AppIcon name="Youtube" className="bg-white">
          <span className="grid h-5 w-7 place-items-center rounded-md bg-[#f03323]">
            <span className="border-y-4 border-l-[7px] border-y-transparent border-l-white" />
          </span>
        </AppIcon>
        <span />
        <AppIcon name="Chrome" className="bg-white">
          <span className="grid size-7 place-items-center rounded-full bg-[conic-gradient(from_-60deg,#ea4335_0_120deg,#fbbc05_0_240deg,#34a853_0)]">
            <span className="size-3 rounded-full border-2 border-white bg-[#4285f4]" />
          </span>
        </AppIcon>
        <AppIcon name="Pronto" className="bg-white">
          <span className="grid size-7 place-items-center rounded-full border border-ink">
            <Icon name="utensils" width={14} height={14} />
          </span>
        </AppIcon>
        <AppIcon name="Facebook" className="bg-[#3578e5]">
          <span className="text-3xl/8 font-bold">f</span>
        </AppIcon>
        <span />
        <AppIcon name="" className="bg-[#5b6cf0]" />
        <span />
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <OfferQuestion
      name="branded-app"
      title="Branded mobile app"
      question="Would you like to recommend your own branded app to food clients?"
      benefits={[
        "This app is optimized for frequent ordering",
        "This app features only this restaurant",
        "This app has your logo background",
      ]}
      picture={<HomeScreen />}
    />
  );
}
