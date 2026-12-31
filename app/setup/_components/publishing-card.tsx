import Link from "next/link";
import type { ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";

/** The card of every Publishing screen. Without `next`, put it in a form: Next submits it. */
export function PublishingCard({
  title,
  back,
  next,
  tinted = false,
  children,
}: {
  title: string;
  back?: { href: string; label: string };
  /** Where Next leads when there is nothing to check. Null leaves Next out. */
  next?: string | null;
  /** Puts the content on light grey. */
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <Card variant="floating" className="mx-auto my-6 w-[calc(100%-2rem)] max-w-[640px] border-line/60 overflow-hidden shadow-xs lg:my-11">
      <header className="flex items-center gap-3 border-b border-line/50 px-4 py-4 sm:gap-4 sm:px-7">
        {back && (
          <Link
            href={back.href}
            aria-label={back.label}
            className="grid h-10 w-11 shrink-0 place-items-center rounded-md border border-neutral-300 hover:bg-sand"
          >
            <Icon name="chevron-right" className="rotate-180" />
          </Link>
        )}
        <h1 className="min-w-0 flex-1 font-display text-[22px]/7 font-bold">{title}</h1>
        {next === null ? null : next ? (
          <ButtonLink href={next} className="px-6!">
            Next
          </ButtonLink>
        ) : (
          <Button type="submit" className="px-6!">
            Next
          </Button>
        )}
      </header>
      <div className={`px-4 pt-5 pb-7 text-sm/6 sm:px-7 ${tinted ? "bg-neutral-50" : ""}`}>{children}</div>
    </Card>
  );
}
