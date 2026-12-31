"use client";

import { useRouter } from "next/navigation";
import { useRef, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { useStepState } from "../../use-step-state";
import { PublishingCard } from "../../_components/publishing-card";
import { AgreementNote } from "../_components/agreement-note";
import { PolicyDialog } from "../_components/policy-dialog";
import { sampleButtonStyles, usePolicyEditor } from "../_components/policy-editor";

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);

const never = () => () => {};
/** Today, or "" while the page is prerendered: the build's date would be wrong. */
const useToday = () => useSyncExternalStore(never, () => new Date().toLocaleDateString("en-AU"), () => "");

export default function TermsForm() {
  const router = useRouter();
  const today = useToday();
  const [restaurant] = useStepState("profile.name", "");
  const [legalName] = useStepState("official.legal-name", "");
  const disclaimer = useRef<HTMLDialogElement>(null);
  const editor = usePolicyEditor(
    "terms",
    "General terms & conditions",
    `<p>Last Updated: ${today}</p>
<p>These Terms and Conditions apply when ordering online from:</p>
<p>${escapeHtml(restaurant.trim() || "Your Order Jet")}</p>
<p><b>${escapeHtml(legalName.trim() || "[Restaurant legal entity name]")}</b></p>
<p>Agreement hereby incorporates by this reference any additional terms and conditions posted by Restaurant through the Site, or otherwise made available to you by Restaurant.</p>
<p>By using the Site, you affirm that you are of legal age to enter into this Agreement.</p>
<p>If you are an individual accessing or using the Site on behalf of, or for the benefit of, any corporation, partnership or other entity with which you are associated, then you are agreeing to this Agreement on behalf of yourself and such entity.</p>`,
  );

  function accept() {
    editor.loadSample();
    disclaimer.current?.close();
  }

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (editor.check(event.currentTarget)) router.push("/setup/official-details/privacy");
        }}
      >
        <PublishingCard
          title="My general terms & conditions"
          back={{ href: "/setup/official-details", label: "Back to restaurant information" }}
        >
          <p>You need to have a policy (general terms &amp; conditions) when accepting orders online.</p>
          <p className="mt-4 mb-5">
            If you have a website, it is recommended that you include terms and conditions between you and
            your customers that access and use the website. You may include your own terms and conditions
            and, for convenience, we include some sample Terms of Service that may be modified for your
            business needs.
          </p>
          {editor.render(
            <button type="button" onClick={() => disclaimer.current?.showModal()} className={sampleButtonStyles}>
              Restaurant Sample Terms of Service
            </button>,
          )}
          <div className="mt-6 border-t border-line/50 pt-5">
            <AgreementNote entity="on the previous screen" />
          </div>
        </PublishingCard>
      </form>

      <PolicyDialog dialogRef={disclaimer} title="Sample terms of service" action={{ label: "Next", onClick: accept }}>
        <p>By using this guide you confirm that you have read and agreed to this disclaimer:</p>
        <div
          tabIndex={0}
          role="region"
          aria-label="Disclaimer"
          className="mt-5 h-[232px] overflow-y-auto rounded-sm border border-neutral-300 p-4 text-neutral-700"
        >
          The template is not legal advice and by using it you agree to this disclaimer. The materials below
          are for informational purposes only and do not constitute advertising, a solicitation or legal
          advice. You should consult independent legal advice before publishing these agreements. You should
          read the generated information with care and modify, delete or add all and any areas as necessary.
          Use of, access to or transmission of such materials and information or any of the links contained
          herein is not intended to create, and receipt thereof does not constitute formation of, an
          attorney-client (solicitor or legal representative) relationship between us and you.
        </div>
        <div className="mt-6 flex justify-end gap-4">
          <Button variant="outline" onClick={() => disclaimer.current?.close()}>
            Cancel
          </Button>
          <Button onClick={accept}>Continue</Button>
        </div>
      </PolicyDialog>
    </>
  );
}
