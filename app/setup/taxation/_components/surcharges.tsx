import { Switch } from "@/components/ui/switch";
import { useStepState } from "../../use-step-state";

const defaults = [
  { name: "Sunday Surcharge", percent: "10", on: true },
  { name: "Public Holiday Surcharge", percent: "15", on: true },
  { name: "Service Fee / Packaging Fee", percent: "0", on: false },
];

export function Surcharges() {
  const [surcharges, setSurcharges] = useStepState("tax.surcharges", defaults);

  function update(name: string, changes: Partial<(typeof defaults)[number]>) {
    setSurcharges(surcharges.map((entry) => (entry.name === name ? { ...entry, ...changes } : entry)));
  }

  return (
    <section aria-labelledby="surcharges" className="mt-6 border-t border-line/50 pt-5">
      <h2 id="surcharges" className="text-base/6 font-bold">
        Surcharges &amp; Fees
      </h2>
      <ul className="mt-3 divide-y divide-line/50">
        {surcharges.map(({ name, percent, on }) => (
          <li key={name} className="flex items-center gap-3 py-3 last:pb-0">
            <span aria-hidden className="min-w-0 flex-1 text-sm/[22px] font-medium">
              {name}
            </span>
            {/* A surcharge that is off is not charged, so its amount is locked and not checked. */}
            <span className="flex h-8 w-[76px] shrink-0 items-center rounded-full border border-line bg-sand/40 pr-2.5 font-mono text-sm/[22px] font-medium outline-offset-2 outline-brand has-disabled:text-muted/60 has-focus-visible:outline-2">
              <input
                type="number"
                inputMode="decimal"
                aria-label={`${name}, percent`}
                min={0}
                max={100}
                step={0.1}
                required
                disabled={!on}
                value={percent}
                onChange={(event) => update(name, { percent: event.target.value })}
                className="h-full min-w-0 flex-1 appearance-none text-center outline-none [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span aria-hidden>%</span>
            </span>
            <Switch label={name} hideLabel checked={on} onChange={(next) => update(name, { on: next })} />
          </li>
        ))}
      </ul>
    </section>
  );
}
