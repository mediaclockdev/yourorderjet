import { type Ref, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Switch } from "@/components/ui/switch";
import { NOT_BLANK, TextField } from "@/components/ui/text-field";
import { UnitField } from "@/components/ui/unit-field";

export type TaxGroup = { id: string; name: string; appliesTo: string; rate: string };

/** `group` is undefined when adding. The default group can't be deleted, only replaced by another default. */
export function TaxGroupForm({
  ref,
  group,
  isDefault,
  takenNames,
  onSave,
  onCancel,
  onDelete,
}: {
  ref: Ref<HTMLFormElement>;
  group?: TaxGroup;
  isDefault: boolean;
  takenNames: string[];
  onSave: (values: Omit<TaxGroup, "id">, makeDefault: boolean) => void;
  onCancel: () => void;
  onDelete?: () => void;
}) {
  const [values, setValues] = useState({
    name: group?.name ?? "",
    appliesTo: group?.appliesTo ?? "",
    rate: group?.rate ?? "",
  });
  const [makeDefault, setMakeDefault] = useState(false);
  const [error, setError] = useState("");

  const field = (key: keyof typeof values) => ({
    name: key,
    value: values[key],
    required: true,
  });

  return (
    <form
      ref={ref}
      aria-label={group ? `Edit ${group.name}` : "Add tax group"}
      onSubmit={(event) => {
        event.preventDefault();
        const name = values.name.trim();
        if (takenNames.some((taken) => taken.toLowerCase() === name.toLowerCase())) {
          setError(`${name} already exists. Use a different name.`);
          return;
        }
        onSave({ name, appliesTo: values.appliesTo.trim(), rate: String(Number(values.rate)) }, makeDefault);
      }}
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
      className="my-3 rounded-3xl border border-line/80 bg-sand/40 p-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Group name"
          variant="box"
          {...field("name")}
          pattern={NOT_BLANK}
          title="Enter a group name"
          maxLength={40}
          autoComplete="off"
          autoFocus
          onChange={(event) => {
            setError("");
            setValues({ ...values, name: event.target.value });
          }}
        />
        <TextField
          label="Applies to"
          variant="box"
          {...field("appliesTo")}
          pattern={NOT_BLANK}
          title="Enter what this tax applies to"
          maxLength={60}
          autoComplete="off"
          onChange={(event) => setValues({ ...values, appliesTo: event.target.value })}
        />
      </div>
      <FieldError className="text-xs/4 font-medium not-empty:mt-2">{error}</FieldError>
      <div className="mt-4 space-y-4">
        <UnitField
          label="Tax rate:"
          unit="%"
          inputMode="decimal"
          min={0}
          max={100}
          step={0.001}
          {...field("rate")}
          onChange={(rate) => setValues({ ...values, rate })}
        />
        {!isDefault && (
          <Switch label="Use as the default tax group" checked={makeDefault} onChange={setMakeDefault} />
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" variant="success">
          Save
        </Button>
        <Button variant="link" onClick={onCancel}>
          Cancel
        </Button>
        {onDelete && (
          <Button variant="link" onClick={onDelete} className="ml-auto">
            Delete tax group
          </Button>
        )}
      </div>
    </form>
  );
}
