"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { UndoStatus } from "@/components/ui/undo-status";
import { blankItem, type MenuItem, useEditingItem, useMenuItems } from "./menu-items";

export default function MenuList() {
  const [items, setItems] = useMenuItems();
  const [, setEditing] = useEditingItem();
  const [deleted, setDeleted] = useState<{ name: string; items: MenuItem[] } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  function openItem(id: string) {
    setDeleted(null);
    setEditing(id);
  }

  return (
    <div className="p-4 sm:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Eyebrow>Menu setup</Eyebrow>
          <h1 ref={heading} tabIndex={-1} className="mt-1.5 font-display text-[26px]/8 font-bold outline-none">
            Menu
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <ButtonLink href="/setup/menu/items" onClick={() => openItem(blankItem.id)}>
            Add Menu Item
          </ButtonLink>
          <ButtonLink href="/setup/official-details" variant="outline">
            Next
          </ButtonLink>
        </div>
      </header>

      <UndoStatus
        message={deleted ? `${deleted.name} deleted.` : undefined}
        onUndo={() => {
          if (deleted) setItems(deleted.items);
          setDeleted(null);
          heading.current?.focus();
        }}
      />

      <Card variant="raised" className="mt-6 border-line/60 px-4 sm:px-6">
        {items.length === 0 ? (
          <p className="py-10 text-center text-sm/[22px] text-muted">
            No items yet. Items you add appear here.
          </p>
        ) : (
          <ul className="divide-y divide-line/50">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-3.5">
                {item.photo && (
                  <Image
                    src={item.photo}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-2xl object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm/[22px] font-medium wrap-break-word">{item.name}</h2>
                  <p className="text-xs/4 font-medium tracking-[0.2px] wrap-break-word text-muted">
                    {item.category}
                  </p>
                </div>
                <p className="font-mono text-sm/[22px] font-semibold">{item.price}</p>
                <div className="flex shrink-0">
                  <ButtonLink
                    href="/setup/menu/items"
                    variant="ghost"
                    aria-label={`Edit ${item.name}`}
                    onClick={() => openItem(item.id)}
                    className="grid size-8 place-items-center p-0! hover:bg-brand-soft"
                  >
                    <Icon name="edit" height={16} />
                  </ButtonLink>
                  <button
                    type="button"
                    aria-label={`Delete ${item.name}`}
                    onClick={() => {
                      setDeleted({ name: item.name, items });
                      setItems(items.filter((other) => other !== item));
                      heading.current?.focus();
                    }}
                    className="grid size-8 place-items-center rounded-full hover:bg-brand-soft"
                  >
                    <Icon name="trash" height={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
