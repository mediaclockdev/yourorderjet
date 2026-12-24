import { Switch } from "@/components/ui/switch";
import { UnitField } from "@/components/ui/unit-field";
import { SettingsPanel } from "../../_components/settings-panel";
import { useStepState } from "../../use-step-state";

const defaults = { minGuests: "2", maxGuests: "8", minAdvance: "15", maxAdvance: "8", holdTime: "15" };
const MINUTES_PER_DAY = 24 * 60;

export function ReservationSettings() {
  const [settings, setSettings] = useStepState("table.settings", defaults);
  const [preorder, setPreorder] = useStepState("table.preorder", false);

  const field = (key: keyof typeof defaults) => ({
    name: key,
    value: settings[key],
    onChange: (value: string) => setSettings({ ...settings, [key]: value }),
  });

  return (
    <SettingsPanel>
      <div className="space-y-4">
        <UnitField label="Minimum guests:" unit="guests" min={1} {...field("minGuests")} />
        <UnitField label="Maximum guests:" unit="guests" min={settings.minGuests || 1} {...field("maxGuests")} />
        <UnitField
          label="Minimum time in advance:"
          unit="min"
          min={0}
          max={Number(settings.maxAdvance) * MINUTES_PER_DAY || undefined}
          {...field("minAdvance")}
        />
        <UnitField label="Maximum time in advance:" unit="days" min={1} {...field("maxAdvance")} />
        <UnitField label="When guests are late, hold table for:" unit="min" min={0} {...field("holdTime")} />
      </div>
      <div className="mt-5 border-t border-line/50 pt-4">
        <Switch
          label="Allow guests to pre-order their food when booking a table"
          checked={preorder}
          onChange={setPreorder}
        />
      </div>
    </SettingsPanel>
  );
}
