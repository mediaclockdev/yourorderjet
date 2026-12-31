"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useId, useState } from "react";
import { CheckMark } from "@/components/ui/check-mark";
import { useStepState } from "../../use-step-state";
import { PublishingCard } from "../../_components/publishing-card";
import { sampleButtonStyles, usePolicyEditor } from "../_components/policy-editor";

const guide = `<p>This guide is for information only. It is not legal advice, and we give no advice about the content, interpretation, or application of any law, regulation, or regulatory guideline. You must seek your own legal counsel to understand the applicability of any law or regulation on your processing of personal information.</p>
<p>Additional Resources and Websites:</p>
<ul><li>GDPR: <a href="https://gdpr-info.eu/">https://gdpr-info.eu/</a></li><li>CCPA: <a href="https://oag.ca.gov/privacy/ccpa">https://oag.ca.gov/privacy/ccpa</a></li></ul>`;

function Consent({
  label,
  more,
  children,
  ...props
}: {
  label: string;
  /** Shown by a "Learn more" button. */
  more?: string;
  children?: ReactNode;
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="flex gap-3">
      <input
        type="checkbox"
        id={id}
        {...props}
        onChange={(event) => props.onChange(event.target.checked)}
        className="mt-[3px] size-[18px] shrink-0 cursor-pointer accent-leaf"
      />
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="cursor-pointer">
          {label}
        </label>
        {more && (
          <>
            {" "}
            <button
              type="button"
              aria-expanded={open}
              aria-describedby={id}
              onClick={() => setOpen(!open)}
              className="font-medium underline underline-offset-2"
            >
              Learn more
            </button>
            {open && <p className="mt-1 text-xs/5 text-muted">{more}</p>}
          </>
        )}
        {children}
      </div>
    </div>
  );
}

const preselectOptions = [
  { value: true, label: "Yes, client clicks to OPT-OUT" },
  { value: false, label: "No, client clicks to OPT-IN" },
];

export default function PrivacyForm() {
  const router = useRouter();
  const editor = usePolicyEditor("privacy", "Privacy policy", guide);
  const [publish, setPublish] = useStepState("privacy.publish", false);
  const [cookies, setCookies] = useStepState("privacy.cookies", true);
  const [marketing, setMarketing] = useStepState("privacy.marketing", true);
  const [preselect, setPreselect] = useStepState("privacy.preselect", false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        // ponytail: no backend, so nothing is published. Publish here before moving on once there is one.
        if (editor.check(event.currentTarget)) router.push("/setup/facebook");
      }}
    >
      <PublishingCard
        title="Your privacy policy"
        back={{ href: "/setup/official-details/terms", label: "Back to terms & conditions" }}
      >
        <p>You need to have a privacy policy when operating online.</p>
        <p className="mt-3 mb-5">
          Paste your existing Privacy Policy below or create a new one. Learn more at the Privacy Policy
          guide.
        </p>
        {editor.render(
          <button type="button" onClick={editor.loadSample} className={sampleButtonStyles}>
            Privacy Policy guide
          </button>,
        )}
        <div className="mt-6 space-y-3 border-t border-line/50 pt-5">
          <Consent
            label={'By pressing "Next", the privacy policy above will be published.'}
            name="publish"
            required
            checked={publish}
            onChange={setPublish}
          />
          <Consent
            label="Show cookie consent manager to food clients."
            more="Asks customers which cookies they accept when they open your ordering page."
            name="cookies"
            checked={cookies}
            onChange={setCookies}
          />
          <Consent
            label="Show restaurant marketing consent for emails to food clients."
            more="Asks customers whether they want marketing emails from your restaurant."
            name="marketing"
            checked={marketing}
            onChange={setMarketing}
          >
            {marketing && (
              <fieldset className="mt-3 min-w-0 border border-neutral-300 px-4 py-3.5">
                <legend className="float-left mb-2 w-full font-semibold">Preselect consent for food clients?</legend>
                {preselectOptions.map((option) => (
                  <label
                    key={option.label}
                    className="group relative clear-both flex min-h-9 w-fit cursor-pointer items-center gap-2.5 rounded-lg outline-offset-2 outline-brand has-focus-visible:outline-2"
                  >
                    <input
                      type="radio"
                      name="preselect"
                      checked={preselect === option.value}
                      onChange={() => setPreselect(option.value)}
                      className="sr-only"
                    />
                    <CheckMark className="-my-1" emptyClassName="m-px size-[18px] border border-neutral-400" />
                    {option.label}
                  </label>
                ))}
              </fieldset>
            )}
          </Consent>
        </div>
      </PublishingCard>
    </form>
  );
}
