"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { NameDialog } from "../_components/name-dialog";
import { useStepState } from "../use-step-state";
import { CuisineOption } from "./_components/cuisine-option";
import { cuisinesWithPhotos } from "./_components/cuisine-photo";
import { SelectedCuisineCard } from "./_components/selected-cuisine-card";

const extras = ["Indian", "Chinese", "Thai"];

export function CuisineSetup() {
  const router = useRouter();
  const [selected, setSelected] = useStepState("cuisine.selected", ["Pizza", "Burger", "Pasta"]);
  const [added, setAdded] = useStepState<string[]>("cuisine.added", []);
  const [expanded, setExpanded] = useState(false);
  const [message, setMessage] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selectionRef = useRef<HTMLHeadingElement>(null);

  const all = [...cuisinesWithPhotos, ...added, ...extras];
  const catalogue = expanded ? all : [...cuisinesWithPhotos, ...added];
  const selection = all.filter((name) => selected.includes(name));

  function setChecked(name: string, checked: boolean) {
    setSelected(checked ? [...selected, name] : selected.filter((n) => n !== name));
    setMessage("");
  }

  return (
    <div className="mx-auto max-w-[864px] px-4 py-6 lg:py-10">
      <Card variant="raised" className="border-line/60">
        <div className="border-b border-line/40 px-4 py-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <div>
              <Eyebrow>Restaurant basics · Step 4 of 5</Eyebrow>
              <h1 className="relative top-px mt-0.5 font-display text-[26px]/8 font-bold">Restaurant cuisine</h1>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button className="px-6" onClick={() => dialogRef.current?.showModal()}>
                Add Cuisine Category
              </Button>
              <Button
                className="px-6"
                onClick={() =>
                  selection.length
                    ? router.push("/setup/account-confirmation")
                    : setMessage("Select at least one cuisine to continue.")
                }
              >
                Next
              </Button>
            </div>
          </div>
          <p role="status" className="text-sm/5 font-medium text-brand not-empty:mt-3 sm:text-right">
            {message}
          </p>
        </div>

        <div className="p-4 sm:p-6">
          <section aria-labelledby="cuisine-selection">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="cuisine-selection"
                ref={selectionRef}
                tabIndex={-1}
                className="relative top-px text-base/6 font-semibold tracking-[0.1px]"
              >
                Your selection:
              </h2>
              <p aria-live="polite" className="font-mono text-xs/4 font-medium tracking-[0.2px] text-muted">
                {selection.length} selected
              </p>
            </div>
            {selection.length ? (
              <ul className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {selection.map((name) => (
                  <SelectedCuisineCard
                    key={name}
                    name={name}
                    onRemove={() => {
                      setChecked(name, false);
                      // The remove button is about to disappear; keep keyboard focus nearby.
                      selectionRef.current?.focus();
                    }}
                  />
                ))}
              </ul>
            ) : (
              <p className="mt-3 rounded-3xl border border-dashed border-line px-4 py-8 text-center text-sm/[22px] text-muted">
                No cuisines selected yet. Choose at least one below.
              </p>
            )}
          </section>

          <section className="mt-6 border-t border-line/40 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-x-3">
              <h2 id="cuisine-catalogue" className="relative top-px text-base/6 font-semibold tracking-[0.1px]">
                Select your cuisines:
              </h2>
              <p id="cuisine-hint" className="text-xs/4 font-medium tracking-[0.2px] text-muted">
                Choose all that apply
              </p>
            </div>
            <fieldset
              id="cuisine-options"
              aria-labelledby="cuisine-catalogue"
              aria-describedby="cuisine-hint"
              className="mt-3 grid grid-cols-2 gap-x-4 gap-y-[9px] sm:grid-cols-3 lg:auto-rows-[182px] lg:grid-rows-[178px]"
            >
              {catalogue.map((name) => (
                <CuisineOption
                  key={name}
                  name={name}
                  checked={selected.includes(name)}
                  onChange={(checked) => setChecked(name, checked)}
                />
              ))}
            </fieldset>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="cuisine-options"
                className="tap text-sm/5 font-medium tracking-[0.1px] text-leaf hover:underline"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            </div>
          </section>
        </div>
      </Card>

      <NameDialog
        dialogRef={dialogRef}
        title="Add cuisine category"
        label="Cuisine name"
        existing={all}
        hint={(name) => (catalogue.includes(name) ? "" : "Choose Show more to see it.")}
        onAdd={(name) => {
          setAdded([...added, name]);
          setChecked(name, true);
        }}
      />
    </div>
  );
}
