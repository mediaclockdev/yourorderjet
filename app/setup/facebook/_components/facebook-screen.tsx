import type { ReactNode } from "react";
import { handwriting } from "../../_components/handwriting";
import { PublishingCard } from "../../_components/publishing-card";

/** One of the three Facebook screens: a picture of Facebook with a handwritten instruction below it. */
export function FacebookScreen({
  back,
  next,
  instruction,
  children,
}: {
  back?: string;
  next: string;
  instruction: string;
  children: ReactNode;
}) {
  return (
    <PublishingCard title="Facebook Shop Now" back={back ? { href: back, label: "Back" } : undefined} next={next} tinted>
      {children}
      <p className={`mx-auto mt-7 max-w-[480px] text-center text-lg/7 text-balance text-neutral-700 sm:text-xl/7 ${handwriting.className}`}>
        {instruction}
      </p>
    </PublishingCard>
  );
}

/** A hand-drawn arrow. `d` is its line and `head` its tip. */
export function Arrow({ d, head, className }: { d: string; head: string; className: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`absolute size-10 text-neutral-700 ${className}`}
    >
      <path d={d} />
      <path d={head} />
    </svg>
  );
}
