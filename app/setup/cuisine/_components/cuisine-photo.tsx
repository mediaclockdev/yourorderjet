import Image, { type StaticImageData } from "next/image";
import { Icon } from "@/components/ui/icon";
import burger from "@/public/cuisines/burger.jpg";
import fastFood from "@/public/cuisines/fast-food.jpg";
import italian from "@/public/cuisines/italian.jpg";
import pasta from "@/public/cuisines/pasta.jpg";
import pizza from "@/public/cuisines/pizza.jpg";
import starters from "@/public/cuisines/starters.jpg";

// The design stretches each photo to the card's width and crops it vertically:
// height and top are percentages of the visible photo area.
const photos: Record<string, { src: StaticImageData; height: string; top: string }> = {
  Pizza: { src: pizza, height: "304.2%", top: "-166.3%" },
  Burger: { src: burger, height: "311%", top: "-146.2%" },
  Pasta: { src: pasta, height: "277%", top: "-94.7%" },
  "Fast food": { src: fastFood, height: "126.5%", top: "-26.8%" },
  Starters: { src: starters, height: "294.7%", top: "-112.2%" },
  Italian: { src: italian, height: "147.6%", top: "-17.4%" },
};

export const cuisinesWithPhotos = Object.keys(photos);

/** Shows an icon for cuisines without a photo. */
export function CuisinePhoto({ name, className }: { name: string; className: string }) {
  const photo = photos[name];
  return (
    <div className={`relative grid shrink-0 place-items-center overflow-hidden bg-sand ${className}`}>
      {photo ? (
        <Image
          src={photo.src}
          alt=""
          loading="eager"
          sizes="(min-width: 640px) 250px, 50vw"
          className="absolute left-0 w-full max-w-none"
          style={{ height: photo.height, top: photo.top }}
        />
      ) : (
        <Icon name="cuisine" width={20} height={28} />
      )}
    </div>
  );
}
