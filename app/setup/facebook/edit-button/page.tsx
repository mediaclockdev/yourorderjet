import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { Arrow, FacebookScreen } from "../_components/facebook-screen";

export const metadata: Metadata = { title: "Facebook: edit your button" };

const actions = [
  { icon: "gear", name: "Follow", text: "Make it easy for people to follow your page." },
  { icon: "gift", name: "View Gift Card", text: "Choose a website where people can purchase your gift cards." },
  { icon: "utensils", name: "Start Order", text: "Choose a website where people can order your food." },
  { icon: "calendar", name: "Book Now", text: "Choose where people can book with you." },
];

export default function Page() {
  return (
    <FacebookScreen
      back="/setup/facebook"
      next="/setup/facebook/link"
      instruction="Go to your Facebook page and edit your call to action button."
    >
      <div
        role="img"
        aria-label="Facebook's Edit Page Button window, with an arrow pointing to Start Order"
        className="mx-auto mt-1 max-w-[388px] rounded-md bg-white shadow-md"
      >
        <div className="relative border-b border-neutral-200 py-3 text-center text-sm/6 font-semibold">
          Edit Page Button
          <span className="absolute top-2.5 right-4 grid size-7 place-items-center rounded-full bg-neutral-200">
            <Icon name="close" width={14} height={14} tint />
          </span>
        </div>
        <div className="p-3.5">
          <p className="px-1 text-xs/5 font-semibold">Choose the action you want your Page visitors to take.</p>
          {actions.map(({ icon, name, text }) => {
            const chosen = name === "Start Order";
            return (
              <div
                key={name}
                className={`relative mt-1 flex items-center gap-2.5 rounded-sm p-2 ${chosen ? "bg-neutral-100" : ""} ${name === "Book Now" ? "opacity-60" : ""}`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-neutral-200">
                  <Icon name={icon} width={16} height={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs/4 font-semibold">{name}</span>
                  <span className="block text-[11px]/4 text-neutral-500">{text}</span>
                </span>
                {name === "Follow" ? (
                  <span className="size-4 rounded-full border border-neutral-500" />
                ) : (
                  <Icon name="chevron-right" width={14} height={16} />
                )}
                {chosen && <Arrow d="M2 36C18 35 28 26 30 8" head="M24 14l6-7 5 8" className="top-[70%] -left-3 z-10" />}
              </div>
            );
          })}
        </div>
      </div>
    </FacebookScreen>
  );
}
