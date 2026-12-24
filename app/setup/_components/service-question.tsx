import { YesNo } from "@/components/ui/yes-no";

export function ServiceQuestion({
  question,
  description,
  small = false,
  ...props
}: {
  question: string;
  description?: string;
  small?: boolean;
  name: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-x-6 gap-y-3">
      {/* Floating stops the browser treating the legend specially, so it lays out as a flex item. */}
      <legend className="float-left min-w-0 flex-[1_1_15rem] font-medium">
        <span className={small ? "text-sm/[22px]" : "text-base/6"}>{question}</span>
        {description && (
          <span className="mt-0.5 block text-sm/[22px] font-normal text-muted">{description}</span>
        )}
      </legend>
      <YesNo size="md" {...props} />
    </fieldset>
  );
}
