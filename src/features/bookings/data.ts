/**
 * Seed data for the bookings prototype. There is no backend: the "today" of the demo is
 * Monday 5 October 2026, matching the dates in the Figma frames.
 */
export const TODAY = new Date(2026, 9, 5);

export const CREATOR = { initials: "AK", site: "creators.app/aanya", link: "creator.link/aanya" };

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

export const REQUESTS: CallRequest[] = [
  {
    id: "priya",
    audience: "fan",
    name: "Priya Sharma",
    handle: "@priya.wellness",
    context: "First-time booking",
    kind: "Video",
    duration: "30 min",
    price: 1500,
    date: new Date(2026, 9, 8),
    time: "4:00 – 4:30 PM",
    start: "4:00 PM",
    respondIn: "22h",
    note: "1 other request for this time · the first one you accept gets the slot",
    message:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
    since: "Fan since Aug 2026",
  },
  {
    id: "rohan",
    audience: "fan",
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    context: "Booked 2 calls before",
    kind: "Voice",
    duration: "15 min",
    price: 800,
    date: new Date(2026, 9, 9),
    time: "11:00 – 11:15 AM",
    start: "11:00 AM",
    respondIn: "40h",
    message: "Quick fitness Q&A, following up on our last call.",
    since: "Fan since Mar 2026",
  },
  {
    id: "zomato",
    audience: "brand",
    name: "Zomato",
    handle: "@zomato",
    context: "Found you through your AI agent",
    kind: "Video",
    duration: "30 min",
    price: 12000,
    date: new Date(2026, 9, 12),
    time: "3:00 – 3:30 PM",
    start: "3:00 PM",
    respondIn: "30h",
    message:
      "We're planning a Diwali food series and would love to walk you through the brief before we send a contract.",
    since: "Brand · Food delivery",
  },
  {
    id: "lenskart",
    audience: "brand",
    name: "Lenskart",
    handle: "@lenskart",
    context: "Worked with you in June",
    kind: "Video",
    duration: "15 min",
    price: 6000,
    date: new Date(2026, 9, 13),
    time: "11:00 – 11:15 AM",
    start: "11:00 AM",
    respondIn: "44h",
    message:
      "Quick intro call about our winter eyewear launch — happy to work around your schedule.",
    since: "Brand · Eyewear",
  },
];

export const UPCOMING: UpcomingCall[] = [
  {
    id: "kabir",
    audience: "fan",
    name: "Kabir Singh",
    kind: "Video",
    duration: "30 min",
    price: 1500,
    date: new Date(2026, 9, 5),
    time: "4:00 – 4:30 PM",
  },
  {
    id: "ananya",
    audience: "fan",
    name: "Ananya Rao",
    kind: "Voice",
    duration: "15 min",
    price: 800,
    date: new Date(2026, 9, 7),
    time: "6:00 – 6:15 PM",
  },
  {
    id: "meera",
    audience: "fan",
    name: "Meera Iyer",
    kind: "Video",
    duration: "30 min",
    price: 1500,
    date: new Date(2026, 9, 10),
    time: "12:00 – 12:30 PM",
  },
];

export const NEXT_CALL = UPCOMING[0];

export type PastCall = UpcomingCall & { status: "Completed" | "Declined" | "Cancelled" | "Missed" };

export const PAST_CALLS: PastCall[] = [
  {
    id: "p1",
    audience: "fan",
    name: "Sana Kapoor",
    kind: "Video",
    duration: "30 min",
    price: 1500,
    date: new Date(2026, 9, 2),
    time: "5:00 – 5:30 PM",
    status: "Completed",
  },
  {
    id: "p2",
    audience: "brand",
    name: "Nykaa",
    kind: "Video",
    duration: "30 min",
    price: 10000,
    date: new Date(2026, 9, 1),
    time: "12:00 – 12:30 PM",
    status: "Completed",
  },
  {
    id: "p3",
    audience: "fan",
    name: "Arjun Nair",
    kind: "Voice",
    duration: "15 min",
    price: 800,
    date: new Date(2026, 8, 29),
    time: "7:00 – 7:15 PM",
    status: "Missed",
  },
  {
    id: "p4",
    audience: "fan",
    name: "Ishita Bose",
    kind: "Video",
    duration: "30 min",
    price: 1500,
    date: new Date(2026, 8, 27),
    time: "11:00 – 11:30 AM",
    status: "Declined",
  },
  {
    id: "p5",
    audience: "fan",
    name: "Rohan Mehta",
    kind: "Voice",
    duration: "15 min",
    price: 800,
    date: new Date(2026, 8, 24),
    time: "6:00 – 6:15 PM",
    status: "Completed",
  },
  {
    id: "p6",
    audience: "brand",
    name: "boAt",
    kind: "Video",
    duration: "15 min",
    price: 5000,
    date: new Date(2026, 8, 20),
    time: "3:00 – 3:15 PM",
    status: "Cancelled",
  },
];

/** Earnings shown on the summary card. */
export const EARNED = { month: "Oct", amount: 24300, change: "+18% vs September" };

/** Calls on or after today and within the next 6 days. */
export const thisWeek = (calls: UpcomingCall[]) =>
  calls.filter((c) => {
    const days = (c.date.getTime() - TODAY.getTime()) / 86_400_000;
    return days >= 0 && days < 7;
  });

export const STATS = [
  { label: "Total live streams", value: "1,000" },
  { label: "Total video calls", value: "1,000" },
  { label: "Total audio calls", value: "1,000" },
  { label: "Total bookings", value: "1,000" },
];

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

/** "TODAY" or "WED" for the date tile. */
export const dayLabel = (date: Date) =>
  sameDay(date, TODAY) ? "Today" : date.toLocaleDateString("en-US", { weekday: "short" });

export const firstName = (name: string) => name.split(" ")[0];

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
