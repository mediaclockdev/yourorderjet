"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SetupProgress } from "./setup-progress";
import { StepItem } from "./step-item";
import { basics, groups, services } from "./steps";

export function SetupSidebar() {
  const segment = useSelectedLayoutSegment();
  const inServices = services.items.some((step) => step.slug === segment);
  const section = inServices ? services : basics;
  const current = section.items.findIndex((step) => step.slug === segment);
  const progress = section.items[current].progress ?? 0;
  const isWebsite = segment === "website";
  // The design draws the opening screens of each section with bolder groups, and Payments listed.
  const early = segment === "profile" || segment === "location" || segment === "pickup";

  // Toggles are remembered per route, so each screen starts with its own groups open.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const visibleGroups = (early ? groups : groups.slice(0, -1)).map((group) => {
    const key = `${segment}/${group.title}`;
    const open =
      toggled[key] ??
      (group === basics || (group === services && (inServices || segment === "location")));
    return { ...group, group, key, open };
  });

  return (
    <aside
      aria-label="Restaurant setup"
      className="flex min-w-0 flex-1 flex-col border-r border-line/50 bg-white lg:w-72 lg:flex-none"
    >
      <div className="flex items-center justify-between border-b border-line/40 px-5 py-4">
        <div>
          <p className="font-mono text-xs/4 font-semibold tracking-[1.2px] text-muted">SETUP</p>
          {isWebsite && (
            <h2 className="mt-0.5 font-display text-base/6 font-bold tracking-[0.1px]">First-Time Wizard</h2>
          )}
        </div>
        <p className="rounded-full bg-leaf-soft px-2.5 py-1 font-mono text-xs/4 font-semibold tracking-[0.2px] text-leaf-ink">
          {current + 1} / {section.items.length}
        </p>
      </div>

      <nav aria-label="Setup steps" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        {visibleGroups.map(({ title, items, group, key, open }, i) => {
          const empty = items.length === 0;
          const divided = i > 0 && visibleGroups[i - 1].open;
          const listId = `setup-group-${i}`;
          return (
            <div
              key={title}
              className={
                divided
                  ? `border-t border-line/40 ${isWebsite ? "mt-1 pt-2" : "pt-3"} ${inServices ? "mt-2" : ""}`
                  : ""
              }
            >
              <button
                type="button"
                disabled={empty}
                aria-expanded={empty ? undefined : open}
                aria-controls={empty ? undefined : listId}
                onClick={() => setToggled({ ...toggled, [key]: !open })}
                className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm/[22px] ${
                  open ? `text-ink ${early ? "font-semibold" : "font-medium"}` : "font-medium text-muted"
                }`}
              >
                {title}
                <Icon name={open ? "chevron-down" : "chevron-right"} />
              </button>
              {!empty && (
                <ul
                  id={listId}
                  hidden={!open}
                  className="mt-1 ml-2 space-y-0.5 border-l border-line/50 pl-3 text-sm/[22px]"
                >
                  {items.map((step, index) => {
                    if (step.hidden) return null;
                    const active = step.slug === segment;
                    const done = group === section ? index < current : group === basics;
                    // Within basics, the first two screens mark every step and the last two only the active one.
                    const marked = group === basics && !inServices ? early : done;
                    const muted =
                      !active && (group === basics && !inServices ? !early && index >= 2 : !done);
                    return (
                      <StepItem
                        key={step.label}
                        step={step}
                        number={group === basics ? index + 1 : undefined}
                        active={active}
                        done={done}
                        bullet={active || marked}
                        className={`${segment === "profile" ? "" : "font-medium"} ${muted ? "text-muted" : ""}`}
                      />
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <SetupProgress
        label={inServices ? "Services & Hours" : isWebsite ? basics.title : "Setup Completion"}
        progress={progress}
      />
    </aside>
  );
}
