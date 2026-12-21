"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ClockIcon, MoreIcon, VideoIcon } from "@/components/ui/Icons";
import { Popover } from "@/components/ui/Popover";
import type { CallPhase } from "@/features/calls/useCallPhase";
import { TODAY } from "@/mocks/bookings";
import { dayLabel, rupees, sameDay, type UpcomingCall } from "../model";
import { Avatar, KindIcon } from "./CallMeta";

/** The "Upcoming" list: date tiles, today's call with Join, and a ··· menu to cancel. */
export function UpcomingList({
  calls,
  nextId,
  phase,
  onJoin,
  onDetails,
  onCancel,
  onCancelAll,
}: {
  calls: UpcomingCall[];
  /** The call later today, which gets the countdown and the Join button. */
  nextId: string | null;
  phase: CallPhase;
  onJoin: () => void;
  onDetails: (call: UpcomingCall) => void;
  onCancel: (call: UpcomingCall) => void;
  onCancelAll: () => void;
}) {
  const [menu, setMenu] = useState<string | null>(null);

  return (
    <section aria-labelledby="upcoming-heading" className="mt-6">
      <h2
        id="upcoming-heading"
        className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-heading uppercase"
      >
        Upcoming <span className="rounded bg-chip px-1.5 text-muted">{calls.length}</span>
      </h2>
      <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-white">
        {calls.map((call) => {
          const today = sameDay(call.date, TODAY);
          const isNext = call.id === nextId;
          return (
            <li key={call.id} className="flex items-center gap-3 px-4 py-3">
              <span
                className={`grid w-10 shrink-0 place-items-center rounded-lg py-1 leading-tight ${
                  today ? "bg-ink text-white" : "bg-field text-heading"
                }`}
              >
                <span className="text-[9px] font-medium uppercase">{dayLabel(call.date)}</span>
                <span className="text-base font-semibold">{call.date.getDate()}</span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-sm font-semibold text-heading">
                  <Avatar name={call.name} size="size-5" />
                  {call.name}
                </p>
                <p className="mt-0.5 flex items-center gap-1 pl-7 text-xs text-muted">
                  <KindIcon kind={call.kind} /> {call.time} ·{" "}
                  {call.audience === "brand" ? "Brand call" : call.kind} · {call.duration}
                  {call.price > 0 && ` · ${rupees(call.price)}`}
                </p>
              </div>

              {isNext && phase === "later" && (
                <span className="flex items-center gap-1 text-xs text-body">
                  <ClockIcon width={12} height={12} /> Starts in 2h 15m
                </span>
              )}
              {isNext && phase === "soon" && (
                <>
                  <span className="rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-medium text-success">
                    Starts in 8 min
                  </span>
                  <Button size="sm" fullWidth={false} onClick={onJoin}>
                    <VideoIcon width={13} height={13} /> Join
                  </Button>
                </>
              )}
              {isNext && phase === "live" && (
                <>
                  <span className="rounded-full bg-error-soft px-2 py-0.5 text-[11px] font-medium text-error">
                    ● Live
                  </span>
                  <Button variant="danger" size="sm" fullWidth={false} onClick={onJoin}>
                    <VideoIcon width={13} height={13} /> Join now
                  </Button>
                </>
              )}
              {!isNext && (
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth={false}
                  onClick={() => onDetails(call)}
                >
                  Details
                </Button>
              )}

              <div className="relative">
                <button
                  type="button"
                  aria-label={`More actions for ${call.name}`}
                  aria-expanded={menu === call.id}
                  onClick={() => setMenu(menu === call.id ? null : call.id)}
                  className="rounded-md p-1 text-muted hover:bg-chip"
                >
                  <MoreIcon />
                </button>
                {menu === call.id && (
                  <Popover
                    label={`Actions for ${call.name}`}
                    onClose={() => setMenu(null)}
                    className="top-full right-0 mt-1 w-56"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setMenu(null);
                        onDetails(call);
                      }}
                      className="w-full rounded-md px-2 py-1.5 text-left text-[13px] hover:bg-field"
                    >
                      View details
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenu(null);
                        onCancel(call);
                      }}
                      className="w-full rounded-md px-2 py-1.5 text-left text-[13px] text-error hover:bg-error-soft"
                    >
                      Cancel call
                    </button>
                    <div className="my-1 border-t border-line" />
                    <button
                      type="button"
                      onClick={() => {
                        setMenu(null);
                        onCancelAll();
                      }}
                      className="w-full rounded-md bg-error px-2 py-1.5 text-left text-[13px] font-medium text-white hover:bg-error-hover"
                    >
                      Cancel all upcoming calls
                    </button>
                  </Popover>
                )}
              </div>
            </li>
          );
        })}
        {calls.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-muted">No upcoming calls yet.</li>
        )}
      </ul>
    </section>
  );
}
