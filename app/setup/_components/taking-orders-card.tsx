import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";

/** The card both Taking orders steps share: a header with the Next button, then text beside a picture. */
export function TakingOrdersCard({
  step,
  title,
  next,
  picture,
  children,
}: {
  step: string;
  title: string;
  next: ReactNode;
  picture: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card variant="raised" className="mx-auto my-6 w-[calc(100%-2rem)] max-w-[760px] overflow-hidden border-line/60 lg:my-24">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line/40 px-5 py-5 sm:px-8">
        <div>
          <Eyebrow>{`Taking orders · ${step}`}</Eyebrow>
          <h1 className="mt-0.5 font-display text-[26px]/8 font-bold">{title}</h1>
        </div>
        {next}
      </header>
      <div className="grid gap-x-8 sm:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_310px]">
        <div className="self-center px-5 py-8 sm:pr-0 sm:pl-8">{children}</div>
        <div aria-hidden className="grid justify-items-center px-5 sm:pl-0">
          {picture}
        </div>
      </div>
    </Card>
  );
}
