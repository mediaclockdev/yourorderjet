import { Icon } from "@/components/ui/icon";
import { CuisinePhoto } from "./cuisine-photo";

export function SelectedCuisineCard({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl border border-line/60 lg:h-[203px]">
      <CuisinePhoto name={name} className="aspect-[248/146]" />
      <div className="flex flex-1 items-center justify-between gap-2 py-3 px-3.5">
        <span className="min-w-0 text-sm/[22px] font-semibold wrap-break-word">{name}</span>
        <button
          type="button"
          aria-label={`Remove ${name}`}
          className="grid size-6 shrink-0 place-items-center rounded-full hover:bg-brand-soft"
          onClick={onRemove}
        >
          <Icon name="remove" />
        </button>
      </div>
    </li>
  );
}
