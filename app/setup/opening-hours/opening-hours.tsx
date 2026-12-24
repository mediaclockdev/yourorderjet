"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import { ServiceCard } from "../_components/service-card";
import { Exceptions } from "./_components/exceptions";
import { WeeklyHours } from "./_components/weekly-hours";

export default function OpeningHours() {
  const router = useRouter();
  const editor = useRef<HTMLFormElement>(null);

  // Next also saves hours that are being edited, and stays here if they are invalid.
  // An unfinished special day is kept as a draft.
  function next() {
    editor.current?.requestSubmit();
    if (!editor.current) router.push("/setup/scheduled-orders");
  }

  return (
    <ServiceCard title="When are you open?" onNext={next}>
      <WeeklyHours editorRef={editor} />
      <Exceptions />
    </ServiceCard>
  );
}
