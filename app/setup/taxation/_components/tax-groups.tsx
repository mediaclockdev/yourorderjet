import { type Ref, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { UndoStatus } from "@/components/ui/undo-status";
import { useStepState } from "../../use-step-state";
import { type TaxGroup, TaxGroupForm } from "./tax-group-form";

const defaultGroups: TaxGroup[] = [
  { id: "food", name: "Standard Food GST", appliesTo: "All Food Items (18 items)", rate: "10" },
  { id: "drinks", name: "Beverage GST", appliesTo: "All Drinks (10 items)", rate: "10" },
  { id: "exempt", name: "Tax Exempt / Zero-Rated", appliesTo: "Unprepared items", rate: "0" },
];
const NEW = "new";

const formatRate = (rate: string) =>
  `${Number(rate).toLocaleString("en", { minimumFractionDigits: 1, maximumFractionDigits: 3 })}%`;

const useTaxGroups = () => useStepState("tax.groups", defaultGroups);
const useDefaultGroup = () => useStepState("tax.defaultGroup", "food");

/** The default group's rate, shown on the Payment methods step. */
export function useDefaultTaxRate() {
  const [groups] = useTaxGroups();
  const [defaultId] = useDefaultGroup();
  return Number(groups.find((group) => group.id === defaultId)?.rate ?? 0);
}

/** `editorRef` is set while a group is being added or edited. */
export function TaxGroups({ editorRef }: { editorRef: Ref<HTMLFormElement> }) {
  const [groups, setGroups] = useTaxGroups();
  const [defaultId, setDefaultId] = useDefaultGroup();
  const [editing, setEditing] = useState<string | null>(null);
  const [beforeDelete, setBeforeDelete] = useState<{ name: string; groups: TaxGroup[] } | null>(null);
  const section = useRef<HTMLElement>(null);

  function close(id: string) {
    flushSync(() => setEditing(null));
    section.current?.querySelector<HTMLElement>(`[data-edit="${id}"]`)?.focus();
  }

  function open(id: string) {
    setBeforeDelete(null);
    setEditing(editing === id ? null : id);
  }

  const form = (group?: TaxGroup) => (
    <TaxGroupForm
      key={group?.id ?? NEW}
      ref={editorRef}
      group={group}
      isDefault={group?.id === defaultId}
      takenNames={groups.filter((other) => other !== group).map((other) => other.name)}
      onSave={(values, makeDefault) => {
        const id = group?.id ?? crypto.randomUUID();
        setGroups(
          group ? groups.map((other) => (other === group ? { ...values, id } : other)) : [...groups, { ...values, id }],
        );
        if (makeDefault) setDefaultId(id);
        close(id);
      }}
      onCancel={() => close(group?.id ?? NEW)}
      onDelete={
        group && group.id !== defaultId
          ? () => {
              setBeforeDelete({ name: group.name, groups });
              setGroups(groups.filter((other) => other !== group));
              close(NEW);
            }
          : undefined
      }
    />
  );

  return (
    <section ref={section} aria-labelledby="tax-groups" className="pt-5">
      <h2 id="tax-groups" className="text-base/6 font-bold">
        Tax Groups
      </h2>
      <ul className="mt-3 divide-y divide-line/50">
        {groups.map((group) => (
          <li key={group.id}>
            <div className="flex items-center justify-between gap-3 py-3.5">
              <div className="min-w-0">
                <h3 className="text-sm/[22px] font-medium wrap-break-word">{group.name}</h3>
                <p className="mt-0.5 text-xs/4 font-medium tracking-[0.2px] wrap-break-word text-muted">
                  Applies to: {group.appliesTo}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <p className="font-mono text-sm/[22px] font-semibold">{formatRate(group.rate)}</p>
                {group.id === defaultId && (
                  <p className="rounded-full border border-line px-2 py-0.5 text-xs/4 font-medium tracking-[0.2px] text-muted">
                    Default
                  </p>
                )}
                <button
                  type="button"
                  aria-label={`Edit ${group.name}`}
                  aria-expanded={editing === group.id}
                  data-edit={group.id}
                  onClick={() => open(group.id)}
                  className="grid size-8 place-items-center rounded-full hover:bg-brand-soft"
                >
                  <Icon name="edit" height={16} />
                </button>
              </div>
            </div>
            {editing === group.id && form(group)}
          </li>
        ))}
      </ul>
      {editing === NEW && form()}
      <UndoStatus
        message={beforeDelete ? `${beforeDelete.name} deleted.` : undefined}
        onUndo={() => {
          if (beforeDelete) setGroups(beforeDelete.groups);
          setBeforeDelete(null);
          close(NEW);
        }}
      />
      <Button
        variant="outline"
        data-edit={NEW}
        aria-expanded={editing === NEW}
        onClick={() => open(NEW)}
        className="mt-3 inline-flex items-center gap-2 font-medium!"
      >
        <Icon name="plus" tint height={16} />
        Add Tax Group
      </Button>
    </section>
  );
}
