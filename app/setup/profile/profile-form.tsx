"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { BannerUpload } from "./_components/banner-upload";
import { LogoUpload } from "./_components/logo-upload";
import { RestaurantDetails } from "./_components/restaurant-details";

export default function ProfileForm() {
  const router = useRouter();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/setup/location");
      }}
      className="p-4 sm:p-8"
    >
      <header className="flex flex-col items-start justify-between gap-4 border-b border-line/30 pb-6 md:flex-row md:items-center">
        <div>
          <Eyebrow>Step 1 of 4 · Restaurant basics</Eyebrow>
          <h1 className="mt-1 font-display text-4xl/11 font-bold tracking-[-0.23px] [font-feature-settings:'liga']">Restaurant Profile</h1>
          <p className="mt-1 text-sm/[22px] text-muted">
            Set up your restaurant&apos;s brand identity, cuisine, address, and contact details for
            customers.
          </p>
        </div>
        <Button type="submit" className="max-md:hidden">
          Save &amp; Continue
          <Icon name="arrow-right-white" />
        </Button>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-[272px_minmax(0,1fr)]">
        <Card className="border-line/40 p-5">
          <h2 className="text-base/6 font-semibold">Logo &amp; Banner</h2>
          <p className="mt-0.5 text-xs/4 font-medium tracking-[0.2px] text-muted">
            Shown on your ordering header and hero.
          </p>
          <LogoUpload />
          <BannerUpload />
        </Card>
        <RestaurantDetails />
      </div>

      {/* On phones the button follows the fields instead of sitting above them. */}
      <Button type="submit" className="mt-6 w-full md:hidden">
        Save &amp; Continue
        <Icon name="arrow-right-white" />
      </Button>
    </form>
  );
}
