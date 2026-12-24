"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { UndoStatus } from "@/components/ui/undo-status";
import { NameDialog } from "../../_components/name-dialog";
import { useStepState } from "../../use-step-state";
import { ItemDetails } from "../_components/item-details";
import { ItemModifiers } from "../_components/item-modifiers";
import { blankItem, formatPrice, type MenuItem, type Priced, sampleItem, useEditingItem, useMenuItems } from "../menu-items";

const formatAll = (entries: Priced[]) =>
  entries.map((entry) => ({ ...entry, name: entry.name.trim(), price: formatPrice(entry.price) }));

export default function ItemEditor() {
  const [items] = useMenuItems();
  const [editing] = useEditingItem();
  const item = items.find((other) => other.id === editing);
  // Remounts for each item, so one item's draft never shows up in another's form.
  return <ItemForm key={item?.id ?? blankItem.id} item={item} />;
}

function ItemForm({ item }: { item?: MenuItem }) {
  const router = useRouter();
  const [items, setItems] = useMenuItems();
  const [categories, setCategories] = useStepState("menu.categories", ["Burgers & Brioche", "Sides", "Drinks"]);
  const [draft, setDraft] = useStepState(`menu.draft.${item?.id ?? blankItem.id}`, item ?? sampleItem);
  const [discarded, setDiscarded] = useState<MenuItem | null>(null);
  const [topping, setTopping] = useState<Priced | null>(null);
  const [toppingError, setToppingError] = useState("");
  const toppingForm = useRef<HTMLFormElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function update(changes: Partial<MenuItem>) {
    setDiscarded(null);
    setDraft({ ...draft, ...changes });
  }

  /** The toppings including the one being typed, or null if that one is not valid. */
  function withTopping() {
    if (!topping) return draft.toppings;
    if (!toppingForm.current?.reportValidity()) return null;
    const name = topping.name.trim();
    if (draft.toppings.some((other) => other.name.toLowerCase() === name.toLowerCase())) {
      setToppingError(`${name} is already in the list.`);
      return null;
    }
    return [...draft.toppings, { ...topping, name, price: formatPrice(topping.price) }];
  }

  function closeTopping() {
    setTopping(null);
    setToppingError("");
    document.getElementById("open-topping")?.focus();
  }

  function save(event: FormEvent) {
    event.preventDefault();
    // An untouched topping row is ignored; a started one is added, or blocks saving if it is invalid.
    const toppings = topping?.name || topping?.price ? withTopping() : draft.toppings;
    if (!toppings) return;
    const next = {
      ...draft,
      id: item?.id ?? crypto.randomUUID(),
      name: draft.name.trim(),
      price: formatPrice(draft.price),
      toppings,
      options: formatAll(draft.options),
    };
    setItems(item ? items.map((other) => (other.id === item.id ? next : other)) : [...items, next]);
    setDraft(item ? next : blankItem);
    setTopping(null);
    setToppingError("");
    setDiscarded(null);
    router.push("/setup/menu");
  }

  return (
    <div className="p-4 sm:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line/40 pb-5">
        <div>
          <ButtonLink
            href="/setup/menu"
            variant="link"
            className="inline-flex items-center gap-1 no-underline! hover:underline!"
          >
            <Icon name="arrow-left" height={16} />
            Back to Menu
          </ButtonLink>
          <h1 className="mt-1 font-display text-[26px]/8 font-bold">{item ? "Edit" : "Add"} Menu Item</h1>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="font-medium!"
            onClick={() => {
              setDiscarded(draft);
              setDraft(item ?? blankItem);
              setTopping(null);
              setToppingError("");
            }}
          >
            Discard
          </Button>
          <Button type="submit" form="menu-item" className="px-6 font-medium">
            Save Item
          </Button>
        </div>
      </header>

      <UndoStatus
        message={discarded ? "Changes discarded." : undefined}
        onUndo={() => {
          if (discarded) setDraft(discarded);
          setDiscarded(null);
        }}
      />

      <form id="menu-item" onSubmit={save} className="mt-6 grid items-start gap-6 xl:grid-cols-[7fr_10fr]">
        <ItemDetails draft={draft} categories={categories} update={update} />
        <ItemModifiers
          draft={draft}
          update={update}
          topping={topping}
          toppingError={toppingError}
          onToppingChange={(next) => {
            setToppingError("");
            setTopping(next);
          }}
          onToppingCancel={closeTopping}
        />
      </form>

      {/* Forms can't be nested, so the topping fields point here with their `form` attribute. */}
      <form
        id="add-topping"
        ref={toppingForm}
        onSubmit={(event) => {
          event.preventDefault();
          const toppings = withTopping();
          if (!toppings) return;
          update({ toppings });
          closeTopping();
        }}
      />

      <Button className="mt-6 px-6 font-medium" onClick={() => dialog.current?.showModal()}>
        Add Category
      </Button>
      <NameDialog
        dialogRef={dialog}
        title="Add category"
        label="Category name"
        existing={categories}
        onAdd={(name) => {
          setCategories([...categories, name]);
          update({ category: name });
        }}
      />
    </div>
  );
}
