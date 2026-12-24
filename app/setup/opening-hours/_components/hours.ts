export const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** 24-hour "HH:MM" times. A close before the open means it closes the next day. */
export type Hours = { open: string; close: string };
/** One entry per day from Monday; null is closed. */
export type Schedule = (Hours | null)[];

export const usualHours: Hours = { open: "11:30", close: "22:00" };

/** Joins neighbouring days that have the same hours. */
export function groupDays(schedule: Schedule) {
  const rows: { days: number[]; hours: Hours | null }[] = [];
  schedule.forEach((hours, day) => {
    const last = rows.at(-1);
    if (last && last.hours?.open === hours?.open && last.hours?.close === hours?.close) last.days.push(day);
    else rows.push({ days: [day], hours });
  });
  return rows;
}

export function formatDays(days: number[]) {
  const first = dayNames[days[0]];
  return days.length > 1 ? `${first} – ${dayNames[days.at(-1)!]}` : first;
}

function format12(time: string) {
  const [hour, minute] = time.split(":");
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? "AM" : "PM"}`;
}

export function formatHours(hours: Hours | null) {
  if (!hours) return "Closed";
  return `${format12(hours.open)} – ${format12(hours.close)}${hours.close < hours.open ? " (next day)" : ""}`;
}

function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${day} ${monthNames[month - 1]} ${year}`;
}

export function formatPeriod(start: string, end: string) {
  return start === end ? formatDate(start) : `${formatDate(start)} – ${formatDate(end)}`;
}
