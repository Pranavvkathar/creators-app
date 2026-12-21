"use client";

import Link from "next/link";
import { useState } from "react";
import { BackIcon } from "@/components/ui/Icons";
import { PAST_CALLS } from "@/mocks/bookings";
import { rupees, shortDate, type PastCall } from "../model";
import { Avatar, KindIcon } from "./CallMeta";

const FILTERS = ["All", "Completed", "Missed", "Declined", "Cancelled"] as const;
type Filter = (typeof FILTERS)[number];

const STATUS_STYLE: Record<PastCall["status"], string> = {
  Completed: "bg-success-soft text-success",
  Missed: "bg-warning-soft text-warning",
  Declined: "bg-chip text-body",
  Cancelled: "bg-error-soft text-error",
};

/** Booking history, linked from "Past calls" on the bookings page. */
export function PastCallsPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const calls = PAST_CALLS.filter((c) => filter === "All" || c.status === filter);
  const earned = PAST_CALLS.filter((c) => c.status === "Completed").reduce(
    (sum, c) => sum + c.price,
    0,
  );

  return (
    <div className="px-8 py-7">
      <Link
        href="/bookings"
        className="flex w-fit items-center gap-1 text-xs text-muted hover:text-heading"
      >
        <BackIcon width={12} height={12} /> Bookings
      </Link>
      <h1 className="mt-2 text-[22px] font-semibold text-heading">Past calls</h1>
      <p className="mt-1 text-[13px] text-muted">
        Every call from the last 30 days. You earned {rupees(earned)} from completed calls.
      </p>

      <div role="tablist" aria-label="Filter calls" className="mt-5 flex gap-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`h-7 rounded-md px-3 text-xs font-medium ${
              filter === f
                ? "bg-ink text-white"
                : "border border-line bg-white text-body hover:text-heading"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-white">
        {calls.map((call) => (
          <li key={call.id} className="flex items-center gap-3 px-4 py-3">
            <Avatar name={call.name} size="size-8" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-heading">{call.name}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                <KindIcon kind={call.kind} /> {shortDate(call.date)} · {call.time} ·{" "}
                {call.audience === "brand" ? "Brand call" : call.kind} · {call.duration}
              </p>
            </div>
            <span className="text-sm font-semibold text-heading">{rupees(call.price)}</span>
            <span
              className={`w-20 rounded-full px-2 py-0.5 text-center text-[11px] font-medium ${STATUS_STYLE[call.status]}`}
            >
              {call.status}
            </span>
          </li>
        ))}
        {calls.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-muted">
            No {filter.toLowerCase()} calls.
          </li>
        )}
      </ul>
    </div>
  );
}
