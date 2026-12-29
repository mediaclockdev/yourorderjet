import Image from "next/image";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { useImagePreview } from "../../_components/use-image-preview";
import { useStepState } from "../../use-step-state";

export function BannerUpload() {
  const [url, setUrl] = useStepState<string | undefined>("profile.banner", undefined);
  const { error, onChange } = useImagePreview(
    setUrl,
    /^image\//,
    "Choose an image file for the banner.",
  );

  return (
    <>
      <h3 className="mt-5 text-sm/5 font-medium">Hero Banner Image</h3>
      <div
        className={`relative mt-2 aspect-[230/129.375] overflow-hidden rounded-3xl md:max-w-[230px] ${
          url ? "" : "border border-dashed border-outline bg-sand"
        }`}
      >
        {url && <Image src={url} alt="Hero banner preview" fill className="object-cover" />}
        {/* Empty, the whole area is the control; with a banner it shrinks to a button on the image. */}
        <label
          className={`absolute flex cursor-pointer items-center gap-1.5 text-xs/4 font-semibold tracking-[0.2px] whitespace-nowrap outline-brand has-focus-visible:outline-2 ${
            url
              ? "bottom-[13px] left-[13px] rounded-full bg-white px-3 py-1.5 outline-offset-2 hover:bg-sand"
              : "inset-0 justify-center rounded-3xl text-brand -outline-offset-2 hover:underline"
          }`}
        >
          <Icon name="camera" />
          {url ? "Change Banner" : "Upload banner"}
          <input type="file" accept="image/*" onChange={onChange} className="sr-only" />
        </label>
      </div>
      <FieldError className="text-xs/4 font-medium empty:hidden not-empty:mt-2">{error}</FieldError>
    </>
  );
}
