"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { EMAIL_ERROR, useFieldError } from "@/components/ui/use-field-error";
import { PublishingCard } from "../../_components/publishing-card";
import { useAccountEmail, useStepState, useWebsite } from "../../use-step-state";
import { HTML_CODE, HtmlCode } from "../_components/html-code";

const paragraphs = [
  "I hope you are doing well. I've decided to take orders online and table reservations using the online ordering system.",
  'I would like to make it available as soon as possible. Could you please publish the "See MENU and Order" and "Table reservation" buttons on our website?',
  "Please add the buttons in a prominent and visible area at the top of the main page.",
];

const inputStyles = "h-10 min-w-0 rounded-sm border border-neutral-300 bg-white px-3.5 text-sm placeholder:text-neutral-500";
const STATUS = "/setup/legacy-website/status";

export default function WebmasterEmail() {
  const router = useRouter();
  const { url } = useWebsite();
  const [cc] = useAccountEmail();
  const [email, setEmail] = useStepState("legacyWebsite.email", "");
  const [name, setName] = useStepState("legacyWebsite.name", "");
  const { error, handlers } = useFieldError("webmaster's email", EMAIL_ERROR);
  const subject = "Add online ordering + table reservation to my site";

  // ponytail: no backend to send it, so this opens the owner's own email app with everything filled in.
  function send() {
    const greeting = name.trim() ? `Hello ${name.trim()},` : "Hello,";
    const body = [greeting, ...paragraphs, "Here is our personalized HTML code:", HTML_CODE, "Thank you,"].join("\n\n");
    const fields = { ...(cc && { cc }), subject: url ? `${subject} ${url}` : subject, body: body.replace(/\n/g, "\r\n") };
    const query = Object.entries(fields).map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&");
    const link = document.createElement("a");
    link.href = `mailto:${encodeURIComponent(email.trim())}?${query}`;
    link.click();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        send();
        router.push(STATUS);
      }}
    >
      <PublishingCard
        title="Publish website ordering"
        back={{ href: "/setup/legacy-website", label: "Back" }}
        next={null}
        tinted
      >
        <h2 className="font-semibold">Preview the email to your webmaster</h2>
        <div className="mt-4 overflow-hidden rounded-sm border border-neutral-300 bg-white">
          <div
            aria-hidden
            className="h-1.5 bg-[repeating-linear-gradient(135deg,#e5322d_0_12px,#fff_12px_24px,#1414d2_24px_36px,#fff_36px_48px)]"
          />
          <div className="grid items-center gap-x-4 gap-y-3 border-b border-neutral-200 p-4 sm:grid-cols-[68px_minmax(0,1fr)] sm:p-6">
            <label htmlFor="webmaster-email" className="font-semibold">
              Email:
            </label>
            <div className="max-sm:-mt-2">
              <input
                id="webmaster-email"
                name="email"
                type="email"
                required
                autoComplete="off"
                placeholder="Webmaster Email"
                value={email}
                aria-invalid={error ? true : undefined}
                aria-describedby="webmaster-email-error"
                className={`w-full ${inputStyles}`}
                {...handlers}
                onChange={(event) => {
                  handlers.onChange();
                  setEmail(event.target.value);
                }}
              />
              <FieldError id="webmaster-email-error" className="text-sm/5 not-empty:mt-1.5">
                {error}
              </FieldError>
            </div>
            <span className="font-semibold">Cc:</span>
            <span className="rounded-sm bg-neutral-200 px-3.5 py-1.5 wrap-anywhere text-neutral-600 max-sm:-mt-2">
              {cc || "Your email address"}
            </span>
            <span className="self-start font-semibold">Subject:</span>
            <span className="font-semibold wrap-anywhere max-sm:-mt-2">
              {subject} {url}
            </span>
          </div>
          <div className="space-y-4 p-4 text-neutral-700 sm:p-6">
            <p className="flex items-center gap-2">
              Hello
              <input
                aria-label="Webmaster name (optional)"
                name="webmaster-name"
                autoComplete="off"
                placeholder="Webmaster Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={`w-44 ${inputStyles}`}
              />
              ,
            </p>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <div>
              Here is a page that contains our personalized <HtmlCode>HTML code and instructions</HtmlCode>
            </div>
            <p>Thank you,</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <Link href={STATUS} className="font-medium underline underline-offset-4">
            I&apos;ll do this myself
          </Link>
          <Button type="submit" className="px-6!" aria-describedby="send-note">
            Send
          </Button>
        </div>
        <p id="send-note" className="mt-3 text-right text-xs/4 text-muted">
          Opens your email app with this message ready to send.
        </p>
      </PublishingCard>
    </form>
  );
}
