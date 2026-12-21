"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChevronLeftIcon, ChevronRightIcon, WarningIcon } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { shortDate, type UpcomingCall } from "@/features/bookings/model";
import { TODAY } from "@/mocks/bookings";
import { daysBetween, formatSpan, type UnavailableDays } from "../schedule";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const dayOnly = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** Monday-first grid of the month, padded with nulls. */
function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const pad = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  return [
    ...Array<null>(pad).fill(null),
    ...Array.from({ length: count }, (_, i) => new Date(year, month, i + 1)),
  ];
}

/** C27: pick a date range to block, with a warning for calls already booked on those days. */
export function UnavailableDaysDialog({
  booked,
  existing,
  onCancel,
  onAdd,
}: {
  booked: UpcomingCall[];
  /** Days already blocked, listed under the calendar. */
  existing: UnavailableDays[];
  onCancel: () => void;
  onAdd: (days: Omit<UnavailableDays, "id">) => void;
}) {
  const [view, setView] = useState({ year: TODAY.getFullYear(), month: TODAY.getMonth() });
  const [from, setFrom] = useState<Date | null>(null);
  const [to, setTo] = useState<Date | null>(null);
  const [note, setNote] = useState("");
  const noteId = useId();

  const pick = (date: Date) => {
    if (!from || to || date < from) {
      setFrom(date);
      setTo(null);
    } else {
      setTo(date);
    }
  };
  const end = to ?? from;
  const inRange = (d: Date) =>
    from && end && dayOnly(d) >= dayOnly(from) && dayOnly(d) <= dayOnly(end);
  const clashes = from && end ? booked.filter((c) => inRange(c.date)) : [];
  const monthName = new Date(view.year, view.month).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const shift = (delta: number) =>
    setView(({ year, month }) => {
      const d = new Date(year, month + delta);
      return { year: d.getFullYear(), month: d.getMonth() };
    });

  return (
    <Modal
      title="Add unavailable days"
      subtitle="Pick the days you're not available. No one can book you on these days."
      onClose={onCancel}
      width="max-w-[480px]"
      footer={
        <>
          <Button variant="outline" size="sm" fullWidth={false} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            size="sm"
            fullWidth={false}
            disabled={!from}
            onClick={() =>
              from && end && onAdd({ from, to: end, note: note.trim() || "Unavailable" })
            }
          >
            Add unavailable days
          </Button>
        </>
      }
    >
      <div className="rounded-xl border border-line p-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => shift(-1)}
            className="rounded p-1 hover:bg-field"
          >
            <ChevronLeftIcon width={14} height={14} />
          </button>
          <p className="text-[13px] font-semibold text-heading">{monthName}</p>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => shift(1)}
            className="rounded p-1 hover:bg-field"
          >
            <ChevronRightIcon width={14} height={14} />
          </button>
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1 text-center" role="grid" aria-label={monthName}>
          {WEEKDAYS.map((d) => (
            <span key={d} className="text-[10px] text-muted">
              {d}
            </span>
          ))}
          {monthGrid(view.year, view.month).map((date, i) => {
            if (!date) return <span key={`pad-${i}`} />;
            const past = dayOnly(date) < dayOnly(TODAY);
            const edge =
              (from && dayOnly(date) === dayOnly(from)) || (end && dayOnly(date) === dayOnly(end));
            const middle = !edge && inRange(date);
            return (
              <button
                key={date.getDate()}
                type="button"
                disabled={past}
                aria-pressed={Boolean(edge || middle)}
                aria-label={shortDate(date)}
                onClick={() => pick(date)}
                className={`h-8 rounded-md text-xs ${
                  edge
                    ? "bg-ink font-semibold text-white"
                    : middle
                      ? "bg-chip text-heading"
                      : past
                        ? "text-disabled-text"
                        : "text-heading hover:bg-field"
                }`}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-muted">Tap a start day, then an end day.</p>
        {existing.map((u) => (
          <p key={u.id} className="mt-1 text-[11px] text-muted">
            {u.from.toLocaleDateString("en-US", { month: "short" })} {formatSpan(u.from, u.to)} is
            already unavailable ({u.note})
          </p>
        ))}
      </div>

      {from && end && (
        <p className="mt-3 rounded-lg bg-field px-3 py-2 text-xs font-medium text-heading">
          {shortDate(from)}
          {end !== from && ` – ${shortDate(end)}`} · {daysBetween(from, end)}{" "}
          {daysBetween(from, end) === 1 ? "day" : "days"} unavailable
        </p>
      )}

      <label htmlFor={noteId} className="mt-4 block text-xs font-semibold text-heading">
        Note for yourself <span className="font-normal text-muted">(optional)</span>
      </label>
      <input
        id={noteId}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="e.g. Travelling"
        className="mt-1.5 h-9 w-full rounded-lg border border-line px-3 text-sm outline-none focus:border-ink"
      />

      {clashes.length > 0 && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-warning-line bg-warning-soft p-3"
        >
          <p className="flex items-center gap-1.5 text-xs font-semibold text-warning">
            <WarningIcon width={13} height={13} />
            {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on these
            days
          </p>
          <ul className="mt-1.5 space-y-0.5 text-[11px] text-heading">
            {clashes.map((c) => (
              <li key={c.id}>
                <span className="font-semibold">{c.name}</span> · {shortDate(c.date)} · {c.time} ·{" "}
                {c.kind}
              </li>
            ))}
          </ul>
          <p className="mt-1.5 text-[11px] text-body">
            These calls stay booked. If you can&apos;t make one, cancel it from Upcoming and
            they&apos;re refunded automatically.
          </p>
        </div>
      )}
    </Modal>
  );
}
