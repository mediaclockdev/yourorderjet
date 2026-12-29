import { Card } from "@/components/ui/card";
import { CheckMark } from "@/components/ui/check-mark";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { Switch } from "@/components/ui/switch";
import { TextAreaField } from "@/components/ui/text-area-field";
import { PriceField } from "../../menu/_components/price-field";
import { useDefaultTaxRate } from "../../taxation/_components/tax-groups";
import { useStepState } from "../../use-step-state";

const options = ["Pickup / Takeaway orders", "Dine-In / Table ordering"];

export function CashPayments({
  allowed,
  onAllowedChange,
  orderTypes,
  onOrderTypesChange,
  error,
}: {
  allowed: boolean;
  onAllowedChange: (allowed: boolean) => void;
  orderTypes: string[];
  onOrderTypesChange: (orderTypes: string[]) => void;
  error: string;
}) {
  const [maximum, setMaximum] = useStepState("payment.cashMaximum", "$150.00");
  const [instructions, setInstructions] = useStepState("payment.cashInstructions", "");
  const taxRate = useDefaultTaxRate();

  return (
    <Card variant="raised" aria-labelledby="cash-payments" className="min-w-0 border-line/60 p-4 sm:p-6">
      <h2 id="cash-payments" className="text-xl/7 font-bold">
        Cash Payments
      </h2>
      <div className="mt-4">
        <Switch label="Allow Cash Payments" checked={allowed} onChange={onAllowedChange} />
        <p className="mt-0.5 max-w-[290px] pr-14 text-xs/4 font-medium tracking-[0.2px] text-muted">
          Allow customers to pay in cash upon pickup, takeaway, or dine-in.
        </p>
      </div>

      {allowed && (
        <div className="mt-5 space-y-5 border-t border-line/50 pt-4">
          <fieldset aria-describedby="order-type-error" className="min-w-0">
            <legend className="text-base/6 font-bold">Allowed Order Types</legend>
            <div className="mt-1.5">
              {options.map((option) => (
                <label
                  key={option}
                  className="group relative flex min-h-8 w-fit cursor-pointer items-center gap-2 rounded-lg text-sm/[22px] font-medium outline-offset-2 outline-brand has-focus-visible:outline-2"
                >
                  <input
                    type="checkbox"
                    name="order-type"
                    checked={orderTypes.includes(option)}
                    onChange={(event) =>
                      onOrderTypesChange(
                        event.target.checked ? [...orderTypes, option] : orderTypes.filter((o) => o !== option),
                      )
                    }
                    className="sr-only"
                  />
                  <CheckMark icon="check-brand" emptyClassName="m-0.5 size-4 border border-outline" />
                  {option}
                </label>
              ))}
            </div>
            <FieldError id="order-type-error" className="text-xs/4 font-medium not-empty:mt-1.5">
              {error}
            </FieldError>
          </fieldset>

          <div>
            <PriceField
              label="Maximum Order Amount for Cash"
              variant="section"
              name="cash-maximum"
              title="Enter an amount such as 150.00"
              aria-describedby="cash-maximum-hint"
              value={maximum}
              onChange={setMaximum}
            />
            <p id="cash-maximum-hint" className="mt-1.5 text-xs/4 font-medium tracking-[0.2px] text-muted">
              To prevent unpaid or fraudulent high-value orders
            </p>
          </div>

          <TextAreaField
            label="Cash Payment Instructions for Customer"
            variant="section"
            name="cash-instructions"
            rows={3}
            maxLength={200}
            placeholder="Please bring exact cash amount if possible. Our staff carry limited change."
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
          />
        </div>
      )}

      <div className="mt-5 flex items-start gap-2 rounded-3xl border border-line/60 bg-sand/60 p-4">
        <Icon name="info" height={16} className="mt-[3px]" />
        <div>
          <h3 className="text-sm/[22px] font-medium">Taxes &amp; Payments Policy</h3>
          <p className="mt-0.5 text-xs/5 font-medium tracking-[0.2px] text-muted">
            Taxes ({taxRate}% GST) configured in the previous step will apply automatically to both
            online and cash orders at checkout.
          </p>
        </div>
      </div>
    </Card>
  );
}
