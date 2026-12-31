import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { Arrow, FacebookScreen } from "./_components/facebook-screen";

export const metadata: Metadata = { title: "Facebook" };

const bar = "rounded-full bg-neutral-200";

export default function Page() {
  return (
    <FacebookScreen
      next="/setup/facebook/edit-button"
      instruction="Add a direct link to your menu on your restaurant's Facebook page."
    >
      <div
        role="img"
        aria-label="A Facebook page with an arrow pointing to its Add a Button button"
        className="mx-auto mt-2 max-w-[508px] overflow-hidden rounded-md bg-white shadow-md"
      >
        <div className="flex gap-1.5 bg-neutral-200 px-3 py-2">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-neutral-400" />
          ))}
        </div>
        <div className="flex items-center gap-2 border-b border-neutral-100 px-4 py-2.5">
          <Icon name="facebook" width={18} height={18} />
          <span className={`h-2.5 w-24 ${bar}`} />
          <span className="ml-auto flex gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-4 rounded-full bg-neutral-200" />
            ))}
          </span>
        </div>
        <div className="px-4 pt-4 pb-3 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-neutral-300 text-white sm:size-[52px]">
              <Icon name="chef-hat" width={24} height={24} tint />
            </span>
            <span className="min-w-0 flex-1 space-y-2">
              <span className="block h-2 max-w-[104px] rounded-full bg-neutral-300" />
              <span className={`block h-1.5 max-w-[52px] ${bar}`} />
            </span>
            <span className="relative rounded-sm bg-brand px-3 py-2.5 text-xs/4 font-semibold whitespace-nowrap text-white shadow-md sm:px-7">
              + Add a Button
              <Arrow d="M10 36C22 34 27 24 27 8" head="M21 14l6-7 5 8" className="top-[105%] left-1/2" />
            </span>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-neutral-200 pt-4 pb-5">
            <span className="h-1 w-8 rounded-full bg-brand" />
            <span className={`h-1 w-8 ${bar}`} />
            <span className={`h-1 w-8 ${bar}`} />
            <span className={`h-1 w-8 ${bar} max-sm:hidden`} />
          </div>
        </div>
      </div>
    </FacebookScreen>
  );
}
