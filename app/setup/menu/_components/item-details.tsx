import Image from "next/image";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { SelectField } from "@/components/ui/select-field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { NOT_BLANK, TextField } from "@/components/ui/text-field";
import { useImagePreview } from "../../_components/use-image-preview";
import { allergens, dietary, type MenuItem } from "../menu-items";
import { PriceField } from "./price-field";

export function ItemDetails({
  draft,
  categories,
  update,
}: {
  draft: MenuItem;
  categories: string[];
  update: (changes: Partial<MenuItem>) => void;
}) {
  const { error, onChange } = useImagePreview(
    (photo) => update({ photo }),
    /^image\/(png|jpeg|webp)$/,
    "Choose a PNG, JPG or WebP image for the dish.",
  );

  return (
    <Card variant="raised" className="border-line/60 p-4 sm:p-6">
      <h2 className="text-base/6 font-bold">Item Details</h2>

      <div className="mt-5 flex items-center gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-3xl border border-line/60">
          {draft.photo && <Image src={draft.photo} alt="Dish preview" fill className="object-cover" />}
        </div>
        <div>
          <h3 className="text-sm/[22px] font-medium">Dish Photo</h3>
          <label className="relative mt-1 flex cursor-pointer items-center gap-1.5 rounded-sm text-xs/4 font-medium tracking-[0.2px] text-brand outline-offset-2 outline-brand hover:underline has-focus-visible:outline-2">
            <Icon name="camera" tint className="-my-1" />
            Change photo
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={onChange}
              className="sr-only"
            />
          </label>
        </div>
      </div>
      <FieldError className="text-xs/4 font-medium not-empty:mt-2">{error}</FieldError>

      <TextField
        label="Item Name"
        variant="box"
        name="name"
        required
        pattern={NOT_BLANK}
        title="Enter an item name"
        maxLength={80}
        autoComplete="off"
        value={draft.name}
        onChange={(event) => update({ name: event.target.value })}
        className="mt-5"
      />
      <div className="mt-4 grid grid-cols-[5fr_9fr] gap-3 max-[359px]:grid-cols-1">
        <PriceField
          label="Price ($ AUD)"
          name="price"
          value={draft.price}
          onChange={(price) => update({ price })}
        />
        <SelectField
          label="Category"
          variant="box"
          name="category"
          required
          options={categories}
          placeholder="Choose one"
          value={draft.category}
          onChange={(event) => update({ category: event.target.value })}
          inputClassName="truncate pr-7"
        />
      </div>
      <TextAreaField
        label="Description"
        name="description"
        rows={2}
        maxLength={300}
        value={draft.description}
        onChange={(event) => update({ description: event.target.value })}
        className="mt-4"
      />
      <ItemTags tags={draft.tags} onChange={(tags) => update({ tags })} />
    </Card>
  );
}

function ItemTags({ tags, onChange }: { tags: string[]; onChange: (tags: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const all = [...dietary, ...allergens];

  return (
    <section aria-labelledby="item-tags" className="mt-4">
      <h3 id="item-tags" className="text-xs/4 font-medium tracking-[0.2px]">
        Dietary &amp; Allergens
      </h3>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs/4 font-medium tracking-[0.2px]">
        <ul aria-labelledby="item-tags" className="contents">
          {tags.map((tag) => (
            <li
              key={tag}
              className={`rounded-full px-3 py-1 ${allergens.includes(tag) ? "bg-brand-soft/60 text-brand" : "bg-sand"}`}
            >
              {tag}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={open ? "Done choosing labels" : "Add or remove labels"}
          aria-expanded={open}
          aria-controls="item-tag-choices"
          onClick={() => setOpen(!open)}
          className="rounded-full border border-dashed border-line px-2.5 py-1 text-muted hover:bg-sand"
        >
          {open ? "Done" : "+ Add"}
        </button>
      </div>
      <div id="item-tag-choices" hidden={!open} className="mt-3 space-y-3 rounded-2xl bg-sand/60 p-3">
        {[
          { title: "Dietary", choices: dietary },
          { title: "Contains", choices: allergens },
        ].map(({ title, choices }) => (
          <fieldset key={title}>
            <legend className="text-xs/4 font-medium text-muted">{title}</legend>
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-2">
              {choices.map((choice) => (
                <label key={choice} className="flex cursor-pointer items-center gap-1.5 text-xs/4 font-medium">
                  <input
                    type="checkbox"
                    checked={tags.includes(choice)}
                    onChange={(event) =>
                      onChange(all.filter((tag) => (tag === choice ? event.target.checked : tags.includes(tag))))
                    }
                    className="size-4 cursor-pointer accent-leaf"
                  />
                  {choice}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </section>
  );
}
