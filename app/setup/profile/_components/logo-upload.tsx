import Image from "next/image";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { useImagePreview } from "../../_components/use-image-preview";
import { useStepState } from "../../use-step-state";

export function LogoUpload() {
  const [url, setUrl] = useStepState<string | undefined>("profile.logo", undefined);
  const { error, onChange } = useImagePreview(
    setUrl,
    /^image\/(png|jpeg|webp|svg\+xml)$/,
    "Choose a PNG, JPG, WebP or SVG image for the logo.",
  );

  return (
    <>
      <div className="mt-5 flex items-center gap-4 rounded-2xl border border-line/40 bg-sand p-3">
        <div
          className={`relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-3xl shadow-xs ${
            url ? "bg-white" : "bg-brand"
          }`}
        >
          {url ? (
            <Image src={url} alt="Logo preview" fill className="object-contain" />
          ) : (
            <Icon name="logo-mark" width={26} height={36} />
          )}
        </div>
        <div className="md:max-w-[105px] text-xs/4 tracking-[0.2px]">
          <h3 className="text-sm/[22px] font-semibold tracking-normal">Brand Mark</h3>
          <p className="font-medium text-muted">PNG, JPG or SVG · 512×512</p>
          <label className="relative mt-[13px] mb-[3px] block cursor-pointer rounded-sm font-semibold whitespace-nowrap text-brand outline-offset-2 outline-brand hover:underline has-focus-visible:outline-2">
            {url ? "Change logo" : "Upload new logo"}
            <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={onChange} className="sr-only" />
          </label>
        </div>
      </div>
      <FieldError className="text-xs/4 font-medium empty:hidden not-empty:mt-2">{error}</FieldError>
    </>
  );
}
