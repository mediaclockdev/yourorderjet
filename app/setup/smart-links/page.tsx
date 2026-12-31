import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { CopyLink } from "../_components/copy-link";
import { PublishingCard } from "../_components/publishing-card";
import { ORDER_LINK, RESERVATION_LINK } from "../_components/share-links";

export const metadata: Metadata = { title: "Smart links" };

const channels = [
  { icon: "google", place: "top-1 left-[5%]" },
  { icon: "tiktok", place: "top-[41%] left-0" },
  { icon: "tripadvisor", place: "bottom-0 left-[6%]" },
  { icon: "instagram", place: "top-3 right-[5%]" },
  { icon: "x", place: "top-[43%] right-0" },
  { icon: "yelp", place: "bottom-0 right-[3%]" },
];

const benefits = [
  "Customers order from you directly, without searching for your website.",
  "One link works on every channel, so there is only one to share.",
  "Customers go straight to your menu or your table reservations.",
];

export default function Page() {
  return (
    <PublishingCard title="Smart links" next="/setup/sales-website">
      <p>
        Convert social media views into direct food orders. Use this personalized link on your Google
        Business Profile, Instagram, TikTok, X (formerly Twitter), Yelp, or TripAdvisor to sell more food
        online on different sales channels.
      </p>

      <div aria-hidden className="relative mx-auto mt-6 max-w-[548px] px-9 pt-1 pb-2 sm:px-[74px]">
        <div className="rounded-md bg-white px-6 py-5 text-xs/5 text-neutral-600 shadow-md">
          <div className="flex items-center gap-3.5">
            <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-neutral-800 text-white outline outline-neutral-500 -outline-offset-5">
              <Icon name="utensils" width={18} height={18} tint />
            </span>
            <div className="min-w-0">
              <p className="text-base/6 font-semibold text-ink">Your Restaurant Name</p>
              <p>Restaurant cuisine</p>
            </div>
          </div>
          <p className="mt-4 flex gap-2.5">
            <Icon name="place" width={14} height={20} />
            740 Park Avenue, New York, NY 12345, United States
          </p>
          <p className="mt-1 flex gap-2.5">
            <Icon name="phone" width={14} height={20} />
            +1 234-567-8900
          </p>
          <p className="mt-3 font-semibold text-ink">Order here</p>
          <p className="flex gap-2.5 text-brand">
            <Icon name="link" width={14} height={20} tint className="text-neutral-600" />
            http://www.yourrestaurant.....
          </p>
        </div>
        {channels.map(({ icon, place }) => (
          <span key={icon} className={`absolute grid size-10 place-items-center rounded-full bg-white shadow-md sm:size-12 ${place}`}>
            <Icon
              name={icon}
              width={icon === "tripadvisor" ? 30 : 20}
              height={icon === "tripadvisor" ? 30 : 20}
            />
          </span>
        ))}
      </div>

      <div className="mt-7 space-y-6 border-b border-line/50 pb-6">
        <CopyLink label="Smart Menu Order link" link={ORDER_LINK} />
        <CopyLink label="Smart Table Reservation link" link={RESERVATION_LINK} />
      </div>
      <details className="mt-5">
        <summary className="w-fit cursor-pointer list-none font-medium underline underline-offset-4 [&::-webkit-details-marker]:hidden">
          See benefits
        </summary>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </details>
    </PublishingCard>
  );
}
