import { Switch } from "@/components/ui/switch";
import { UnitField } from "@/components/ui/unit-field";
import { SettingsPanel } from "../../_components/settings-panel";
import { useStepState } from "../../use-step-state";
import { ChoicePills } from "./choice-pills";
import { QrCards } from "./qr-cards";

const modes = ["QR table code", "Counter kiosk"];
const timings = ["Pay at order", "Pay at counter"];
const MAX_TABLES = 500;

export function OrderingSettings() {
  const [mode, setMode] = useStepState("premise.mode", modes[0]);
  const [tables, setTables] = useStepState("premise.tables", "24");
  const [timing, setTiming] = useStepState("premise.timing", timings[0]);
  const [callServer, setCallServer] = useStepState("premise.callServer", true);

  const count = Number(tables);
  const valid = Number.isInteger(count) && count >= 1 && count <= MAX_TABLES;

  return (
    <SettingsPanel>
      <ChoicePills label="Ordering mode:" name="ordering-mode" options={modes} value={mode} onChange={setMode} />
      <div className="mt-5">
        <UnitField
          label="Number of dine-in tables:"
          unit="tables"
          name="tables"
          min={1}
          max={MAX_TABLES}
          value={tables}
          onChange={setTables}
        />
      </div>
      <div className="mt-5 border-t border-line/50 pt-4">
        <ChoicePills
          label="Guest payment timing:"
          name="payment-timing"
          options={timings}
          value={timing}
          onChange={setTiming}
        />
      </div>
      <div className="mt-5 border-t border-line/50 pt-4">
        <Switch
          label="Allow guests to call a server or request the bill from their table"
          checked={callServer}
          onChange={setCallServer}
        />
      </div>
      {mode === modes[0] && <QrCards tables={valid ? count : undefined} />}
    </SettingsPanel>
  );
}
