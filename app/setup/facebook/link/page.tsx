import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { CopyLink } from "../../_components/copy-link";
import { ORDER_LINK } from "../../_components/share-links";
import { Arrow, FacebookScreen } from "../_components/facebook-screen";

export const metadata: Metadata = { title: "Facebook: add your link" };

export default function Page() {
  return (
    <FacebookScreen
      back="/setup/facebook/edit-button"
      next="/setup/smart-links"
      instruction="Add this link to Facebook's 'Start Order' button to give your food clients access to your online menu."
    >
      <CopyLink compact label="Menu link for Facebook" link={ORDER_LINK} />
      <div
        role="img"
        aria-label="Facebook's Order Food window, with an arrow pointing to its Website field"
        className="relative mx-auto mt-6 max-w-[398px] rounded-md bg-white pb-9 shadow-md"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-2.5 text-sm/6 font-semibold">
          <span className="grid size-7 place-items-center rounded-full bg-neutral-200">
            <Icon name="arrow-left" height={16} />
          </span>
          Order Food
          <span className="grid size-7 place-items-center rounded-full bg-neutral-200">
            <Icon name="close" width={14} height={14} tint />
          </span>
        </div>
        <div className="px-4.5 pt-4">
          <p className="pl-3 text-xs/5 font-semibold">Where can people order your food online?</p>
          <p className="mt-2 rounded-sm border border-neutral-300 px-3.5 py-2 text-xs/5 text-neutral-500">Website</p>
        </div>
        <Arrow d="M10 2C6 16 14 28 32 33" head="M25 27l8 6-9 5" className="top-9 -left-3" />
      </div>
    </FacebookScreen>
  );
}
