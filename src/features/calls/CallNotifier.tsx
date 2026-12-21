"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CloseIcon, VideoIcon } from "@/components/ui/Icons";
import { NEXT_CALL } from "@/features/bookings/data";
import { useCallPhase } from "./useCallPhase";

/**
 * C51 / C51b: the pop-up for the next call, shown on every dashboard page
 * except Bookings, which already has the next-call card.
 */
export function CallNotifier() {
  const phase = useCallPhase();
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState<string | null>(null);

  if (phase === "later" || pathname.startsWith("/bookings") || dismissed === phase) return null;
  const live = phase === "live";
  const first = NEXT_CALL.name.split(" ")[0];

  return (
    <div
      role="alert"
      className="fixed top-5 right-6 z-40 w-[330px] rounded-xl border border-line bg-white p-4 shadow-card"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-chip text-xs font-semibold">
          {NEXT_CALL.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <p
            className={`text-[10px] font-semibold tracking-wide uppercase ${live ? "text-error" : "text-muted"}`}
          >
            {live ? "● Live now" : "Starts in 10 min"}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-heading">
            {live
              ? `${first} is waiting — your call has started`
              : `Your call with ${first} is coming up`}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            {NEXT_CALL.name} · {NEXT_CALL.kind} · {NEXT_CALL.duration}
          </p>
        </div>
        <button
          type="button"
          aria-label="Close notification"
          onClick={() => setDismissed(phase)}
          className="text-muted hover:text-heading"
        >
          <CloseIcon width={14} height={14} />
        </button>
      </div>
      <div className="mt-3 flex gap-2">
        <Button variant="outline" size="sm" onClick={() => setDismissed(phase)}>
          {live ? "Dismiss" : "Remind me in 5 min"}
        </Button>
        <Link
          href={`/bookings?call=${phase}`}
          className={`flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-[13px] font-medium text-white ${live ? "bg-error" : "bg-ink"}`}
        >
          <VideoIcon width={14} height={14} />
          {live ? "Join now" : "Open lobby"}
        </Link>
      </div>
    </div>
  );
}
