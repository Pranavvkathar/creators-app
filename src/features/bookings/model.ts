/** Types and helpers for bookings. The seed data lives in src/mocks/bookings.ts. */
import { TODAY } from "@/mocks/bookings";

export type CallKind = "Video" | "Voice";
/** Who asked for the call: a fan books and pays, a brand offers a paid collaboration call. */
export type Audience = "fan" | "brand";

export type CallRequest = {
  id: string;
  audience: Audience;
  name: string;
  handle: string;
  context: string;
  kind: CallKind;
  duration: string;
  price: number;
  date: Date;
  time: string;
  /** Start time alone, e.g. "4:00 PM". */
  start: string;
  respondIn: string;
  note?: string;
  message: string;
  /** "Fan since Aug 2026" or, for brands, "Brand · Food delivery". */
  since: string;
};

export type UpcomingCall = {
  id: string;
  audience: Audience;
  name: string;
  kind: CallKind;
  duration: string;
  price: number;
  date: Date;
  time: string;
};

export type PastCall = UpcomingCall & { status: "Completed" | "Declined" | "Cancelled" | "Missed" };

/** Calls on or after today and within the next 6 days. */
export const thisWeek = (calls: UpcomingCall[]) =>
  calls.filter((c) => {
    const days = (c.date.getTime() - TODAY.getTime()) / 86_400_000;
    return days >= 0 && days < 7;
  });

/** The reason chips in the decline dialog. */
export const DECLINE_REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

/** "Thu, Oct 8" */
export const shortDate = (date: Date) =>
  date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/** "Today" or "Wed" for the date tile (shown in capitals by CSS). */
export const dayLabel = (date: Date) =>
  sameDay(date, TODAY) ? "Today" : date.toLocaleDateString("en-US", { weekday: "short" });

export const firstName = (name: string) => name.split(" ")[0];

/** "1 call", "3 calls" */
export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** Turns an accepted request into an upcoming call, kept in date order. */
export function acceptRequest(upcoming: UpcomingCall[], request: CallRequest): UpcomingCall[] {
  const call: UpcomingCall = {
    id: request.id,
    audience: request.audience,
    name: request.name,
    kind: request.kind,
    duration: request.duration,
    price: request.price,
    date: request.date,
    time: request.time,
  };
  return [...upcoming, call].sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** "4:00 – 4:30 PM" -> "4:00 PM" (the ranges in this demo never cross noon). */
export const startTime = (time: string) => `${time.split(" – ")[0]} ${time.slice(-2)}`;

/** "Today" or "Wed, Oct 7". */
export const relativeDay = (date: Date) => (sameDay(date, TODAY) ? "Today" : shortDate(date));
