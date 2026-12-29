import type { ComponentProps, KeyboardEvent, ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { SelectField } from "@/components/ui/select-field";
import { NOT_BLANK, TextField } from "@/components/ui/text-field";
import { type MenuItem, modifierGroups, type Priced, rules } from "../menu-items";
import { PriceField } from "./price-field";

const newEntry = (): Priced => ({ id: crypto.randomUUID(), name: "", price: "" });
const focus = (id: string) => document.getElementById(id)?.focus();

export function ItemModifiers({
  draft,
  update,
  topping,
  toppingError,
  onToppingChange,
  onToppingCancel,
}: {
  draft: MenuItem;
  update: (changes: Partial<MenuItem>) => void;
  /** The topping being typed, or null while its row is closed. */
  topping: Priced | null;
  toppingError: string;
  onToppingChange: (topping: Priced) => void;
  onToppingCancel: () => void;
}) {
  const unlinked = modifierGroups.filter((group) => !draft.groups.includes(group.name));

  const setOption = (option: Priced, changes: Partial<Priced>) =>
    update({ options: draft.options.map((other) => (other === option ? { ...other, ...changes } : other)) });

  const toppingField = {
    form: "add-topping",
    onKeyDown: (event: KeyboardEvent) => event.key === "Escape" && onToppingCancel(),
  };

  return (
    <Card variant="raised" className="min-w-0 border-line/60 p-4 sm:p-6">
      <h2 className="text-base/6 font-bold">Add-ons &amp; Modifiers</h2>

      <section aria-labelledby="linked-groups" className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <SectionTitle id="linked-groups">Linked Groups</SectionTitle>
          <SelectField
            id="link-group"
            label=""
            aria-label="Link group"
            variant="chip"
            options={unlinked.map((group) => group.name)}
            placeholder={unlinked.length ? "+ Link group" : "All groups linked"}
            disabled={!unlinked.length}
            value=""
            onChange={(event) => update({ groups: [...draft.groups, event.target.value] })}
            inputClassName="w-[138px] max-sm:w-44 text-brand disabled:text-muted"
          />
        </div>
        <ul className="mt-2.5 space-y-2">
          {modifierGroups
            .filter((group) => draft.groups.includes(group.name))
            .map(({ name, detail }) => (
              <li key={name} className="flex items-center justify-between gap-3 rounded-3xl bg-sand/60 py-3 pr-3.5 pl-4">
                <div className="min-w-0">
                  <h4 className="text-sm/5 font-medium">{name}</h4>
                  <p className="text-xs/4 font-medium tracking-[0.2px] text-muted">{detail}</p>
                </div>
                <RemoveButton
                  label={`Unlink ${name}`}
                  onClick={() => {
                    flushSync(() => update({ groups: draft.groups.filter((group) => group !== name) }));
                    focus("link-group");
                  }}
                />
              </li>
            ))}
        </ul>
      </section>

      <section aria-labelledby="extra-toppings" className="mt-6 border-t border-line/40 pt-4">
        <div className="flex items-center justify-between gap-3">
          <SectionTitle id="extra-toppings">Extra Toppings</SectionTitle>
          <AddButton
            id="open-topping"
            aria-expanded={!!topping}
            onClick={() => (topping ? onToppingCancel() : onToppingChange(newEntry()))}
          >
            Add topping
          </AddButton>
        </div>
        <ul className="mt-2.5 flex flex-wrap gap-2 text-xs/4 font-medium tracking-[0.2px]">
          {draft.toppings.map((entry) => (
            <li key={entry.id} className="flex max-w-full items-center rounded-full bg-sand py-1 pr-1.5 pl-3">
              <span className="min-w-0 wrap-break-word">{entry.name}</span>
              <span className="ml-1.5 font-mono font-normal text-muted">+{entry.price}</span>
              <button
                type="button"
                aria-label={`Remove ${entry.name}`}
                onClick={() => {
                  update({ toppings: draft.toppings.filter((other) => other !== entry) });
                  focus("open-topping");
                }}
                className="tap ml-0.5 grid size-5 place-items-center rounded-full hover:bg-brand-soft"
              >
                <Icon name="close" width={10} height={10} />
              </button>
            </li>
          ))}
        </ul>
        {topping && (
          <div className="mt-3 rounded-2xl bg-sand/60 p-3">
            <div className="flex gap-2">
              <TextField
                label="Topping name"
                variant="box"
                {...toppingField}
                required
                pattern={NOT_BLANK}
                title="Enter a topping name"
                maxLength={40}
                autoComplete="off"
                autoFocus
                value={topping.name}
                onChange={(event) => onToppingChange({ ...topping, name: event.target.value })}
                className="min-w-0 flex-1"
              />
              <PriceField
                label="Extra price"
                {...toppingField}
                value={topping.price}
                onChange={(price) => onToppingChange({ ...topping, price })}
                className="w-24 shrink-0"
              />
            </div>
            <FieldError className="text-xs/4 font-medium not-empty:mt-2">{toppingError}</FieldError>
            <div className="mt-3 flex items-center gap-5">
              <Button type="submit" form="add-topping" variant="success">
                Add
              </Button>
              <Button variant="link" onClick={onToppingCancel}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </section>

      <section aria-labelledby="custom-options" className="mt-6 border-t border-line/40 pt-4">
        <div className="flex items-center justify-between">
          <SectionTitle id="custom-options">Custom Options</SectionTitle>
          {draft.options.length > 0 && (
            <span aria-hidden className="w-[74px] text-xs/4 font-medium tracking-[0.2px] text-muted">
              Price
            </span>
          )}
        </div>
        <ul className="space-y-2.5 not-empty:mt-2.5">
          {draft.options.map((option, index) => (
            <li key={option.id} className="flex items-center gap-2">
              <TextField
                label={`Option ${index + 1} name`}
                hideLabel
                variant="box"
                data-option={option.id}
                required
                pattern={NOT_BLANK}
                title="Enter an option name"
                maxLength={60}
                autoComplete="off"
                value={option.name}
                onChange={(event) => setOption(option, { name: event.target.value })}
                className="min-w-0 flex-1 *:mt-0!"
              />
              <PriceField
                label={`Option ${index + 1} price`}
                hideLabel
                value={option.price}
                onChange={(price) => setOption(option, { price })}
                className="w-24 shrink-0 *:mt-0!"
              />
              <RemoveButton
                label={`Remove ${option.name.trim() || `option ${index + 1}`}`}
                onClick={() => {
                  update({ options: draft.options.filter((other) => other !== option) });
                  focus("add-option");
                }}
              />
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <AddButton
            id="add-option"
            onClick={() => {
              const option = newEntry();
              flushSync(() => update({ options: [...draft.options, option] }));
              document.querySelector<HTMLElement>(`[data-option="${option.id}"]`)?.focus();
            }}
          >
            Add option
          </AddButton>
          <SelectField
            label="Rule:"
            variant="chip"
            options={rules}
            value={draft.rule}
            onChange={(event) => update({ rule: event.target.value })}
            inputClassName="w-44 text-ink max-sm:w-52"
          />
        </div>
      </section>
    </Card>
  );
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={id} className="text-xs/4 font-medium tracking-[0.2px] text-muted">
      {children}
    </h3>
  );
}

function AddButton({ children, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="tap flex items-center gap-1.5 text-xs/4 font-medium tracking-[0.2px] text-brand hover:underline"
      {...props}
    >
      <Icon name="plus" tint width={14} height={14} />
      {children}
    </button>
  );
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-brand-soft"
    >
      <Icon name="close" height={16} />
    </button>
  );
}
