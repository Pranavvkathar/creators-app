/**
 * The availability a creator starts with, as shown in the Figma frames. Saved changes are
 * kept in localStorage (see src/lib/persisted.ts).
 */
import { h, type UnavailableDays, type Week } from "@/features/availability/schedule";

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
