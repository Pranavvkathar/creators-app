/**
 * Seed data for the bookings demo. There is no backend: the "today" of the demo is
 * Monday 5 October 2026, matching the dates in the Figma frames.
 *
 * A creator who has finished setting up bookings starts from these requests and calls;
 * any change they make is then kept in localStorage (see src/lib/persisted.ts).
 */
import type { CallRequest, PastCall, UpcomingCall } from "@/features/bookings/model";

export const TODAY = new Date(2026, 9, 5);

export const CREATOR = { initials: "AK", site: "creators.app/aanya", link: "creator.link/aanya" };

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

export const STATS = [
  { label: "Total live streams", value: "1,000" },
  { label: "Total video calls", value: "1,000" },
  { label: "Total audio calls", value: "1,000" },
  { label: "Total bookings", value: "1,000" },
];
