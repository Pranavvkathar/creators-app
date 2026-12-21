"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  CalendarIcon,
  ChevronRightIcon,
  LiveIcon,
  TrendUpIcon,
  VideoIcon,
} from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { Toast, type ToastMessage } from "@/components/ui/Toast";
import { useCallPhase } from "@/features/calls/useCallPhase";
import { STATS } from "@/mocks/bookings";
import {
  acceptRequest,
  firstName,
  plural,
  rupees,
  shortDate,
  type Audience,
  type CallRequest,
  type UpcomingCall,
} from "../model";
import { todaysCall, useBookings } from "../store";
import { BookingLinkCard } from "./BookingLinkCard";
import { BookingsWelcome } from "./BookingsWelcome";
import { DeclineDialog } from "./DeclineDialog";
import { NextCallCard } from "./NextCallCard";
import { RequestCard } from "./RequestCard";
import { RequestPanel } from "./RequestPanel";
import { ScheduleBrandCallDialog } from "./ScheduleBrandCallDialog";
import { SummaryCards } from "./SummaryCards";
import { UpcomingList } from "./UpcomingList";

type Snapshot = { requests: CallRequest[]; upcoming: UpcomingCall[] };
const TABS: { id: Audience; label: string }[] = [
  { id: "brand", label: "Brands" },
  { id: "fan", label: "Fans" },
];
const byDate = (a: UpcomingCall, b: UpcomingCall) => a.date.getTime() - b.date.getTime();

/**
 * C1, C23, C32, C36, C48–C50: requests from fans and brands, and upcoming calls. Until the
 * creator has saved their availability it shows the first-time landing page instead.
 */
export function BookingsPage() {
  const [bookings, setBookings, loaded] = useBookings();
  // Until localStorage is read we can't tell which page this creator should see.
  if (!loaded) return null;
  if (!bookings.setUp) return <BookingsWelcome />;
  return <Bookings state={bookings} setState={(next) => setBookings((b) => ({ ...b, ...next }))} />;
}

function Bookings({ state, setState }: { state: Snapshot; setState: (next: Snapshot) => void }) {
  const phase = useCallPhase();
  const nextCall = todaysCall({ setUp: true, ...state });
  const [tab, setTab] = useState<Audience>("fan");
  const [viewing, setViewing] = useState<CallRequest | null>(null);
  const [declining, setDeclining] = useState<CallRequest | null>(null);
  const [details, setDetails] = useState<UpcomingCall | null>(null);
  const [cancelling, setCancelling] = useState<UpcomingCall | "all" | null>(null);
  const [scheduling, setScheduling] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const clearToast = useCallback(() => setToast(null), []);

  const requests = state.requests.filter((r) => r.audience === tab);
  const count = (audience: Audience) =>
    state.requests.filter((r) => r.audience === audience).length;

  /** Applies a change and offers Undo, which restores the state from before it. */
  const change = (next: Snapshot, text: string) => {
    const before = state;
    setState(next);
    setToast({ text, action: { label: "Undo", run: () => setState(before) } });
  };
  const without = (request: CallRequest) => state.requests.filter((r) => r.id !== request.id);

  const accept = (request: CallRequest) => {
    setViewing(null);
    change(
      { requests: without(request), upcoming: acceptRequest(state.upcoming, request) },
      `Booked · ${request.name}, ${shortDate(request.date)}`,
    );
  };
  const decline = (request: CallRequest) => {
    setDeclining(null);
    setViewing(null);
    change(
      { ...state, requests: without(request) },
      request.audience === "brand"
        ? `Request declined · ${request.name} has been told`
        : `Request declined · ${firstName(request.name)} is refunded ${rupees(request.price)}`,
    );
  };
  const cancel = (target: UpcomingCall | "all") => {
    setCancelling(null);
    if (target === "all") {
      const refund = state.upcoming.reduce((sum, c) => sum + c.price, 0);
      change(
        { ...state, upcoming: [] },
        `${plural(state.upcoming.length, "call")} cancelled · ${rupees(refund)} refunded`,
      );
      return;
    }
    change(
      { ...state, upcoming: state.upcoming.filter((c) => c.id !== target.id) },
      target.price > 0
        ? `Call cancelled · ${firstName(target.name)} is refunded ${rupees(target.price)}`
        : `Call cancelled · ${target.name} has been told`,
    );
  };
  const schedule = (call: UpcomingCall) => {
    setScheduling(false);
    change(
      { ...state, upcoming: [...state.upcoming, call].sort(byDate) },
      `Brand call scheduled · ${call.name}, ${shortDate(call.date)}`,
    );
  };
  const join = () => setToast({ text: "Opening the call lobby…" });

  return (
    <div className="px-8 py-7">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold text-heading">Bookings</h1>
          <p className="mt-1 text-[13px] text-muted">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/bookings/availability"
            className="flex h-9 items-center gap-2 rounded-lg border border-line bg-white px-3 text-[13px] font-medium text-heading hover:bg-field"
          >
            <CalendarIcon width={14} height={14} />
            Manage availability &amp; Pricing
          </Link>
          <button
            type="button"
            onClick={() => setScheduling(true)}
            className="flex h-9 items-center gap-2 rounded-lg bg-ink px-3 text-[13px] font-medium text-white"
          >
            <VideoIcon width={14} height={14} />
            Schedule a brand call
          </button>
        </div>
      </header>

      <ul aria-label="Totals" className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATS.map((stat) => (
          <li key={stat.label} className="rounded-xl border border-line bg-white p-3">
            <div className="rounded-lg bg-field px-3 py-2">
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <LiveIcon width={13} height={13} className="text-brand" />
                {stat.label}
              </p>
              <p className="mt-0.5 text-[15px] font-semibold text-heading">{stat.value}</p>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
              <TrendUpIcon width={13} height={13} className="text-success" />
              <span className="font-medium text-success">+12</span> from last week
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-5 grid gap-5 border-t border-line pt-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div className="flex items-center justify-between">
            <div role="tablist" aria-label="Requests from" className="flex gap-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex h-7 items-center gap-1.5 rounded-md px-3 text-xs font-medium ${
                    tab === t.id
                      ? "bg-ink text-white"
                      : "border border-line bg-white text-body hover:text-heading"
                  }`}
                >
                  {t.label}
                  <span
                    className={`rounded px-1 text-[10px] ${tab === t.id ? "bg-white/15" : "bg-chip"}`}
                  >
                    {count(t.id)}
                  </span>
                </button>
              ))}
            </div>
            <Link
              href="/bookings/past"
              className="flex items-center gap-0.5 text-xs font-medium text-heading hover:underline"
            >
              Past calls <ChevronRightIcon width={12} height={12} />
            </Link>
          </div>

          <section aria-labelledby="needs-heading">
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h2
                id="needs-heading"
                className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-heading uppercase"
              >
                Needs your response
                <span className="rounded bg-chip px-1.5 text-muted">{requests.length}</span>
              </h2>
              <p className="text-[11px] text-muted">
                Unanswered requests expire after 48h, or 2h before the call
              </p>
            </div>
            <div className="mt-2 space-y-3">
              {requests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  onView={() => setViewing(request)}
                  onDecline={() => setDeclining(request)}
                  onAccept={() => accept(request)}
                />
              ))}
              {requests.length === 0 && (
                <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-sm text-muted">
                  You&apos;re all caught up. New requests will show up here.
                </p>
              )}
            </div>
          </section>

          <UpcomingList
            calls={state.upcoming}
            nextId={nextCall?.id ?? null}
            phase={phase}
            onJoin={join}
            onDetails={setDetails}
            onCancel={setCancelling}
            onCancelAll={() => setCancelling("all")}
          />
        </div>

        <aside className="space-y-3">
          <SummaryCards requests={state.requests} upcoming={state.upcoming} />
          <NextCallCard call={nextCall} phase={phase} onJoin={join} />
          <BookingLinkCard onCopied={() => setToast({ text: "Booking link copied" })} />
        </aside>
      </div>

      {viewing && (
        <RequestPanel
          request={viewing}
          onClose={() => setViewing(null)}
          onDecline={() => setDeclining(viewing)}
          onAccept={() => accept(viewing)}
        />
      )}
      {declining && (
        <DeclineDialog
          request={declining}
          onCancel={() => setDeclining(null)}
          onConfirm={() => decline(declining)}
        />
      )}
      {scheduling && (
        <ScheduleBrandCallDialog
          booked={state.upcoming}
          onCancel={() => setScheduling(false)}
          onSchedule={schedule}
        />
      )}
      {details && (
        <Modal
          title={`Call with ${details.name}`}
          subtitle={`${shortDate(details.date)} · ${details.time}`}
          onClose={() => setDetails(null)}
        >
          <p className="text-sm text-body">
            {details.kind} call · {details.duration}
            {details.price > 0 && ` · ${rupees(details.price)} paid`}
          </p>
        </Modal>
      )}
      {cancelling && (
        <Modal
          title={
            cancelling === "all"
              ? `Cancel ${state.upcoming.length === 1 ? "your" : "all"} ${plural(state.upcoming.length, "upcoming call")}?`
              : `Cancel your call with ${firstName(cancelling.name)}?`
          }
          subtitle={
            cancelling === "all"
              ? "Everyone is told and refunded automatically."
              : `${shortDate(cancelling.date)} · ${cancelling.time}`
          }
          onClose={() => setCancelling(null)}
          footer={
            <>
              <Button
                variant="outline"
                size="sm"
                fullWidth={false}
                onClick={() => setCancelling(null)}
              >
                {cancelling === "all" ? "Keep calls" : "Keep call"}
              </Button>
              <Button
                variant="danger"
                size="sm"
                fullWidth={false}
                onClick={() => cancel(cancelling)}
              >
                {cancelling === "all" ? "Cancel all calls" : "Cancel call"}
              </Button>
            </>
          }
        >
          {cancelling !== "all" && (
            <p className="text-sm text-body">
              {cancelling.price > 0
                ? `${firstName(cancelling.name)} gets ${rupees(cancelling.price)} back automatically.`
                : `${cancelling.name} is told the call is off.`}
            </p>
          )}
        </Modal>
      )}
      <Toast toast={toast} onDone={clearToast} />
    </div>
  );
}
