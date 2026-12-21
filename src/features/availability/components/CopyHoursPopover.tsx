"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Popover } from "@/components/ui/Popover";
import { formatTime, sameHours, type Day, type Week } from "../schedule";

/** "Mon, Wed, Thu and Fri" */
const listDays = (days: string[]) =>
  days.length === 1 ? days[0] : `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}`;

/** C26 / C26b: copy one day's hours to other days. Days that already match can't be picked. */
export function CopyHoursPopover({
  week,
  from,
  onCopy,
  onClose,
}: {
  week: Week;
  from: Day;
  onCopy: (days: string[]) => void;
  onClose: () => void;
}) {
  const others = week.filter((d) => d.name !== from.name);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (name: string) =>
    setPicked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));
  const matching = others.filter((d) => sameHours(d, from)).map((d) => d.name.slice(0, 3));
  const summary = from.ranges
    .map((r) => `${formatTime(r.start)} – ${formatTime(r.end)}`)
    .join(", ");

  return (
    <Popover
      label={`Copy ${from.name}'s hours`}
      onClose={onClose}
      className="top-full right-0 mt-1 w-[260px] p-3"
    >
      <p className="text-[13px] font-semibold text-heading">Copy {from.name}&apos;s hours to</p>
      <p className="mt-0.5 text-[11px] text-muted">{summary || "Unavailable"}</p>
      <ul className="mt-2 space-y-0.5">
        {others.map((day) => {
          const matches = sameHours(day, from);
          return (
            <li key={day.name}>
              <label
                className={`flex items-center gap-2 rounded-md px-1.5 py-1 text-[13px] ${matches ? "text-disabled-text" : "text-heading hover:bg-field"}`}
              >
                <input
                  type="checkbox"
                  disabled={matches}
                  checked={picked.includes(day.name)}
                  onChange={() => toggle(day.name)}
                  className="size-3.5 accent-ink"
                />
                <span className="flex-1">{day.name}</span>
                {matches && <span className="text-[11px]">Same hours</span>}
                {!matches && !day.enabled && (
                  <span className="text-[11px] text-muted">Turns it on</span>
                )}
              </label>
            </li>
          );
        })}
      </ul>
      {matching.length > 0 && (
        <p className="mt-2 rounded-md bg-field px-2 py-1.5 text-[11px] text-body">
          {listDays(matching)} already {matching.length === 1 ? "has" : "have"} these hours —
          nothing to copy there.
        </p>
      )}
      <p className="mt-2 text-[11px] text-muted">Replaces the hours on the days you pick.</p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="outline" size="sm" fullWidth={false} onClick={onClose}>
          Cancel
        </Button>
        <Button
          size="sm"
          fullWidth={false}
          disabled={picked.length === 0}
          onClick={() => onCopy(picked)}
        >
          {picked.length === 0
            ? "Copy"
            : picked.length === 1
              ? `Copy to ${picked[0]}`
              : `Copy to ${picked.length} days`}
        </Button>
      </div>
    </Popover>
  );
}
