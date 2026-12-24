import Image from "next/image";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { useImagePreview } from "./use-image-preview";

export function BannerUpload() {
  const { url, error, onChange } = useImagePreview(
    "profile.banner",
    /^image\//,
    "Choose an image file for the banner.",
  );

  return (
    <>
      <h3 className="mt-5 text-sm/5 font-medium">Hero Banner Image</h3>
      <div className="relative mt-2 aspect-[230/129.375] max-w-[230px] overflow-hidden rounded-3xl">
        <Image
          src={url ?? "/hero-banner.jpg"}
          alt="Hero banner preview"
          fill
          sizes="230px"
          loading="eager"
          className="object-cover"
        />
        <label className="absolute bottom-[13px] left-[13px] flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs/4 font-semibold tracking-[0.2px] whitespace-nowrap outline-offset-2 outline-brand hover:bg-sand has-focus-visible:outline-2">
          <Icon name="camera" />
          Change Banner
          <input type="file" accept="image/*" onChange={onChange} className="sr-only" />
        </label>
      </div>
      <FieldError className="text-xs/4 font-medium empty:hidden not-empty:mt-2">{error}</FieldError>
    </>
  );
}
