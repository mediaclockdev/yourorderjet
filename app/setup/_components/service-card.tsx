import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";

/** The card used by the services screens. Without `onNext`, Next submits the form around the card. */
export function ServiceCard({
  title,
  onNext,
  narrow = false,
  children,
}: {
  title: string;
  onNext?: () => void;
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto px-4 py-6 ${narrow ? "max-w-[640px] lg:py-10" : "max-w-[736px] lg:py-8"}`}>
      <Card variant="raised" className="border-line/60">
        <div className="border-b border-line/40 px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Eyebrow>Services &amp; opening hours</Eyebrow>
              <h1 className="mt-0.5 font-display text-[26px]/8 font-bold">{title}</h1>
            </div>
            <Button type={onNext ? "button" : "submit"} onClick={onNext} className="px-6 font-medium">
              Next
            </Button>
          </div>
        </div>
        <div className="px-4 py-6 sm:px-6">{children}</div>
      </Card>
    </div>
  );
}
