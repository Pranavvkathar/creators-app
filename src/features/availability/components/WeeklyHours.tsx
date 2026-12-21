"use client";

import { useState } from "react";
import { CheckIcon, CloseIcon, PlusIcon } from "@/components/ui/Icons";
import {
  TIME_OPTIONS,
  copyHours,
  h,
  nextRange,
  rangeError,
  type Day,
  type Range,
  type Week,
} from "../schedule";
import { CopyHoursPopover } from "./CopyHoursPopover";
import { TimePicker } from "./TimePicker";

/** The picker's times, plus midnight so a range can end at the end of the day. */
const ALL_TIMES = TIME_OPTIONS.concat(h(24));
/** Hours given to a day when it's switched on with none set. */
const DEFAULT_RANGE = { start: h(10), end: h(18) };

/** True when a time falls inside one of the day's other ranges. */
const clashes = (day: Day, index: number, time: number, edge: "start" | "end") =>
  day.ranges.some(
    (r, i) =>
      i !== index &&
      (edge === "start" ? time >= r.start && time < r.end : time > r.start && time <= r.end),
  );

/** The "Weekly hours" card: one row per day with its time ranges. */
export function WeeklyHours({ week, onChange }: { week: Week; onChange: (week: Week) => void }) {
  const [copying, setCopying] = useState<string | null>(null);
  /** The range just added with "+", shown open for editing until confirmed. */
  const [editing, setEditing] = useState<{ day: string; index: number } | null>(null);

  const update = (name: string, next: Partial<Day>) =>
    onChange(week.map((d) => (d.name === name ? { ...d, ...next } : d)));
  const setRange = (day: Day, index: number, next: Range) =>
    update(day.name, { ranges: day.ranges.map((r, i) => (i === index ? next : r)) });

  return (
    <section
      aria-labelledby="weekly-heading"
      className="self-start rounded-xl border border-line bg-white p-5"
    >
      <h2 id="weekly-heading" className="text-sm font-semibold text-heading">
        Weekly hours
      </h2>
      <p className="mt-1 text-xs text-muted">
        Set when you&apos;re free. Fans and brands book from these hours — you approve every
        request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
      </p>

      <ul className="mt-3 divide-y divide-line">
        {week.map((day) => {
          const error = day.enabled ? rangeError(day.ranges) : null;
          const add = nextRange(day);
          return (
            <li key={day.name} className="flex items-start gap-3 py-2.5">
              <label className="flex w-28 shrink-0 items-center gap-2.5 pt-1.5 text-[13px] font-medium text-heading">
                <input
                  type="checkbox"
                  checked={day.enabled}
                  onChange={(e) =>
                    update(day.name, {
                      enabled: e.target.checked,
                      ranges:
                        e.target.checked && day.ranges.length === 0 ? [DEFAULT_RANGE] : day.ranges,
                    })
                  }
                  className="size-4 accent-ink"
                />
                <span className={day.enabled ? "" : "text-disabled-text"}>{day.name}</span>
              </label>

              <div className="flex-1">
                {day.enabled ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {day.ranges.map((range, i) => {
                      const isEditing = editing?.day === day.name && editing.index === i;
                      return (
                        <div
                          key={i}
                          className={`flex items-center gap-1 rounded-lg border p-0.5 ${
                            isEditing ? "border-ink bg-white" : "border-line bg-field"
                          }`}
                        >
                          <TimePicker
                            label={`${day.name} range ${i + 1} start`}
                            value={range.start}
                            options={ALL_TIMES}
                            isBlocked={(t) => t >= range.end || clashes(day, i, t, "start")}
                            onChange={(start) => setRange(day, i, { ...range, start })}
                            defaultOpen={isEditing}
                          />
                          <span className="text-xs text-muted">–</span>
                          <TimePicker
                            label={`${day.name} range ${i + 1} end`}
                            value={range.end}
                            options={ALL_TIMES}
                            isBlocked={(t) => t <= range.start || clashes(day, i, t, "end")}
                            onChange={(end) => setRange(day, i, { ...range, end })}
                          />
                          {isEditing && (
                            <button
                              type="button"
                              aria-label={`Done editing ${day.name} range ${i + 1}`}
                              onClick={() => setEditing(null)}
                              className="grid size-7 place-items-center rounded-md bg-ink text-white"
                            >
                              <CheckIcon width={12} height={12} />
                            </button>
                          )}
                          {day.ranges.length > 1 && (
                            <button
                              type="button"
                              aria-label={`Remove ${day.name} range ${i + 1}`}
                              onClick={() => {
                                if (isEditing) setEditing(null);
                                update(day.name, { ranges: day.ranges.filter((_, j) => j !== i) });
                              }}
                              className="px-1 text-muted hover:text-heading"
                            >
                              <CloseIcon width={12} height={12} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                    {add && (
                      <button
                        type="button"
                        aria-label={`Add hours on ${day.name}`}
                        onClick={() => {
                          update(day.name, { ranges: [...day.ranges, add] });
                          setEditing({ day: day.name, index: day.ranges.length });
                        }}
                        className="grid size-7 place-items-center rounded-md text-heading hover:bg-field"
                      >
                        <PlusIcon width={14} height={14} />
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="pt-1.5 text-xs text-disabled-text">Unavailable</p>
                )}
                {error && (
                  <p role="alert" className="mt-1 text-[11px] text-error">
                    {error}
                  </p>
                )}
              </div>

              <div className="relative pt-1">
                <button
                  type="button"
                  aria-label={`Copy ${day.name}'s hours`}
                  aria-expanded={copying === day.name}
                  onClick={() => setCopying(copying === day.name ? null : day.name)}
                  className="rounded px-1.5 py-0.5 text-[11px] text-muted hover:bg-field hover:text-heading"
                >
                  Copy
                </button>
                {copying === day.name && (
                  <CopyHoursPopover
                    week={week}
                    from={day}
                    onClose={() => setCopying(null)}
                    onCopy={(days) => {
                      onChange(copyHours(week, day.name, days));
                      setCopying(null);
                    }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 flex gap-2 rounded-lg bg-field px-3 py-2.5 text-[11px] text-body">
        <span aria-hidden>ⓘ</span>
        Changes to your hours only apply to new bookings — calls already booked won&apos;t change.
        Every request needs your approval, and unanswered requests expire after 48h or 2h before the
        call.
      </p>
    </section>
  );
}
