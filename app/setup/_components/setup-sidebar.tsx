"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SetupProgress } from "./setup-progress";
import { StepItem } from "./step-item";
import { basics, groups, services } from "./steps";

export function SetupSidebar() {
  // Sign up shows this sidebar behind its form, where there is no step yet.
  const segment = useSelectedLayoutSegment() ?? "profile";
  const section = groups.find((group) => group.items.some((step) => step.slug === segment)) ?? basics;
  const sectionIndex = groups.indexOf(section);
  const inBasics = section === basics;
  // From the third section on, the design folds finished sections away behind a tick.
  const folds = sectionIndex > 1;
  const current = section.items.findIndex((step) => step.slug === segment);
  const progress = section.items[current].progress ?? 0;
  const isWebsite = segment === "website";
  // The design draws the opening screens of each section with bolder groups, and Payments listed.
  const early = ["profile", "location", "account-confirmation", "pickup"].includes(segment);

  // Toggles are remembered per route, so each screen starts with its own groups open.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const listsPayments = early || (folds && segment !== "taxation");
  const visibleGroups = (listsPayments ? groups : groups.slice(0, -1)).map((group, index) => {
    const key = `${segment}/${group.title}`;
    const open =
      toggled[key] ??
      (group === section || (group === basics && !folds) || (group === services && segment === "location"));
    return { ...group, group, key, open, finished: index < sectionIndex };
  });

  return (
    <aside
      aria-label="Restaurant setup"
      className="flex min-w-0 flex-1 flex-col border-r border-line/50 bg-white lg:w-72 lg:flex-none"
    >
      <div className="flex items-center justify-between border-b border-line/40 px-5 py-4">
        <div>
          <p className="font-mono text-xs/4 font-semibold tracking-[1.2px] text-muted">SETUP</p>
          {(isWebsite || segment === "payment-methods") && (
            <h2 className="mt-0.5 font-display text-base/6 font-bold tracking-[0.1px]">First-Time Wizard</h2>
          )}
        </div>
        <p className="rounded-full bg-leaf-soft px-2.5 py-1 font-mono text-xs/4 font-semibold tracking-[0.2px] text-leaf-ink">
          {current + 1} / {section.items.length}
        </p>
      </div>

      <nav aria-label="Setup steps" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        {visibleGroups.map(({ title, items, group, key, open, finished }, i) => {
          const empty = items.length === 0;
          const previous = visibleGroups[i - 1];
          const ticked = folds && finished;
          const divided = previous?.open || (folds && previous?.finished);
          const spacing = isWebsite
            ? "mt-1 pt-2"
            : ticked && !previous?.open
              ? "mt-1 pt-2"
              : inBasics
                ? "pt-3"
                : "mt-2 pt-3";
          const listId = `setup-group-${i}`;
          return (
            <div
              key={title}
              className={divided ? `border-t border-line/40 ${spacing}` : ""}
            >
              <button
                type="button"
                disabled={empty}
                aria-expanded={empty ? undefined : open}
                aria-controls={empty ? undefined : listId}
                onClick={() => setToggled({ ...toggled, [key]: !open })}
                className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm/[22px] ${
                  open || ticked ? `text-ink ${early ? "font-semibold" : "font-medium"}` : "font-medium text-muted"
                }`}
              >
                <span className="flex items-center gap-2">
                  {ticked && <Icon name="check-circle" />}
                  <span>
                    {title}
                    {ticked && <span className="sr-only"> (completed)</span>}
                  </span>
                </span>
                <Icon name={open ? "chevron-down" : "chevron-right"} />
              </button>
              {!empty && (
                <ul
                  id={listId}
                  hidden={!open}
                  className="mt-1 ml-2 space-y-0.5 border-l border-line/50 pl-3 text-sm/[22px]"
                >
                  {items.map((step, index) => {
                    const active = step.slug === segment;
                    const done = group === section ? index < current : finished;
                    // Within basics, the first two screens mark every step and the last two only the active one.
                    const marked = group === basics && inBasics ? early : done;
                    const muted =
                      !active && (group === basics && inBasics ? !early && index >= 2 : !done);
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
        label={section.progressLabel ?? (isWebsite ? basics.title : "Setup Completion")}
        progress={progress}
      />
    </aside>
  );
}
