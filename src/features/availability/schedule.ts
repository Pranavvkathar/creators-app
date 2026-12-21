/** Weekly hours, kept as minutes from midnight so ranges are easy to compare. */
export type Range = { start: number; end: number };
export type Day = { name: string; enabled: boolean; ranges: Range[] };
export type Week = Day[];

export type UnavailableDays = { id: string; from: Date; to: Date; note: string };

export type Rules = { breakBetween: string; notice: string; bookUpTo: string };

export const RECOMMENDED_RULES: Rules = {
  breakBetween: "15 min",
  notice: "24 hours",
  bookUpTo: "30 days ahead",
};
export const RULE_OPTIONS = {
  breakBetween: ["No break", "5 min", "10 min", "15 min", "30 min"],
  notice: ["1 hour", "4 hours", "12 hours", "24 hours", "48 hours"],
  bookUpTo: ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead"],
};

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

export const DEFAULT_WEEK: Week = [
  {
    name: "Monday",
    enabled: true,
    ranges: [
      { start: h(10), end: h(13) },
      { start: h(15), end: h(18) },
    ],
  },
  {
    name: "Tuesday",
    enabled: true,
    ranges: [
      { start: h(10), end: h(13) },
      { start: h(14), end: h(18) },
    ],
  },
  { name: "Wednesday", enabled: true, ranges: [{ start: h(10), end: h(18) }] },
  {
    name: "Thursday",
    enabled: true,
    ranges: [
      { start: h(11), end: h(13) },
      { start: h(14), end: h(18) },
    ],
  },
  { name: "Friday", enabled: true, ranges: [{ start: h(11), end: h(16) }] },
  { name: "Saturday", enabled: true, ranges: [{ start: h(11), end: h(14) }] },
  { name: "Sunday", enabled: false, ranges: [] },
];

export const DEFAULT_UNAVAILABLE: UnavailableDays[] = [
  { id: "travel", from: new Date(2026, 9, 15), to: new Date(2026, 9, 18), note: "Travelling" },
];

/** Every half hour from 6:00 AM to 11:30 PM. */
export const TIME_OPTIONS = Array.from({ length: 36 }, (_, i) => h(6) + i * 30);

/** 600 -> "10:00 AM" */
export function formatTime(minutes: number) {
  const hours = Math.floor(minutes / 60) % 24;
  const mins = minutes % 60;
  const suffix = hours < 12 ? "AM" : "PM";
  const display = hours % 12 === 0 ? 12 : hours % 12;
  return `${display}:${String(mins).padStart(2, "0")} ${suffix}`;
}

export const sameHours = (a: Day, b: Day) =>
  a.enabled === b.enabled &&
  a.ranges.length === b.ranges.length &&
  a.ranges.every((r, i) => r.start === b.ranges[i].start && r.end === b.ranges[i].end);

export const sameWeek = (a: Week, b: Week) => a.every((day, i) => sameHours(day, b[i]));

/** Copies one day's hours onto the named days, replacing what they had. */
export function copyHours(week: Week, from: string, to: string[]): Week {
  const source = week.find((d) => d.name === from);
  if (!source) return week;
  return week.map((day) =>
    to.includes(day.name)
      ? { ...day, enabled: source.enabled, ranges: source.ranges.map((r) => ({ ...r })) }
      : day,
  );
}

/** The next free hour after a day's last range, or null when the day is full. */
export function nextRange(day: Day): Range | null {
  const last = day.ranges.at(-1);
  const start = last ? last.end + 60 : h(10);
  const end = start + 60;
  return end <= h(24) ? { start, end } : null;
}

/** Returns a message when ranges overlap or end before they start. */
export function rangeError(ranges: Range[]): string | null {
  for (const r of ranges) if (r.end <= r.start) return "End time must be after the start time.";
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  for (let i = 1; i < sorted.length; i++)
    if (sorted[i].start < sorted[i - 1].end) return "These hours overlap.";
  return null;
}

/** "15–18" or "Oct 30 – Nov 2" */
export function formatSpan(from: Date, to: Date) {
  const month = (d: Date) => d.toLocaleDateString("en-US", { month: "short" });
  if (from.getTime() === to.getTime()) return `${month(from)} ${from.getDate()}`;
  if (from.getMonth() === to.getMonth()) return `${from.getDate()}–${to.getDate()}`;
  return `${month(from)} ${from.getDate()} – ${month(to)} ${to.getDate()}`;
}

export const daysBetween = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / 86_400_000) + 1;
