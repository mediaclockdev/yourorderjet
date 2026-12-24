import { type Hours, usualHours } from "./hours";

export type SpecialDay = {
  name: string;
  start: string;
  end: string;
  service: string;
  hours: Hours | null;
  notes: string;
};

/** What the form holds before it becomes a SpecialDay. */
export type Draft = {
  event: string;
  customName: string;
  start: string;
  end: string;
  service: string;
  opened: boolean;
  hours: Hours;
  showNotes: boolean;
  notes: string;
};

export const OTHER = "Other event";
export const events = [
  "New Year's Day",
  "Australia Day",
  "Good Friday",
  "Easter Sunday",
  "Anzac Day",
  "Christmas Day",
  "Boxing Day",
  "New Year's Eve",
  OTHER,
];
export const serviceNames = ["All services", "Pickup", "Delivery", "Table reservation", "On premise"];

export const emptyDraft: Draft = {
  event: "",
  customName: "",
  start: "",
  end: "",
  service: serviceNames[0],
  opened: false,
  hours: usualHours,
  showNotes: false,
  notes: "",
};

// The design's sample content.
export const sampleDraft: Draft = { ...emptyDraft, event: "Christmas Day", start: "2026-12-25", end: "2026-12-25" };
export const sampleDays: SpecialDay[] = [
  {
    name: "Christmas Day",
    start: "2026-12-25",
    end: "2026-12-25",
    service: "All services",
    hours: null,
    notes: "Closed for family holiday",
  },
  {
    name: "New Year's Eve",
    start: "2026-12-31",
    end: "2026-12-31",
    service: "All services",
    hours: { open: "11:30", close: "23:30" },
    notes: "Extended evening seating",
  },
];

export function toSpecialDay(draft: Draft): SpecialDay {
  return {
    name: draft.event === OTHER ? draft.customName.trim() : draft.event,
    start: draft.start,
    end: draft.end,
    service: draft.service,
    hours: draft.opened ? draft.hours : null,
    notes: draft.notes.trim(),
  };
}

/** Two entries clash when they set the same service, or all of them, on a shared date. */
export function findClash(day: SpecialDay, days: SpecialDay[]) {
  const all = serviceNames[0];
  return days.find(
    (other) =>
      day.start <= other.end &&
      other.start <= day.end &&
      (day.service === other.service || day.service === all || other.service === all),
  );
}
