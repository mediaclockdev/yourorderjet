import type { Metadata } from "next";
import Image from "next/image";
import { OfferQuestion } from "../_components/offer-question";

export const metadata: Metadata = { title: "Sales optimized website" };

export default function Page() {
  return (
    <OfferQuestion
      name="sales-website"
      title="Sales optimized website"
      question="Interested in a brand new website optimized mainly for online sales?"
      benefits={[
        "Online ordering seamlessly integrated",
        "Best performance on desktop, mobile and tablet",
        "Easy to find in Google and Bing",
      ]}
      next="/setup/legacy-website"
      picture={
        <Image
          src="/restaurant-website.png"
          alt="A restaurant website on a laptop, a tablet and a phone"
          width={260}
          height={155}
          className="mx-auto"
        />
      }
    />
  );
}
