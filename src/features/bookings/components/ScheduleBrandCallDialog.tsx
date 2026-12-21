"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { Modal } from "@/components/ui/Modal";
import { TODAY } from "@/mocks/bookings";
import { sameDay, shortDate, type UpcomingCall } from "../model";

const SLOTS = ["10:00 – 10:30 AM", "11:30 AM – 12:00 PM", "3:00 – 3:30 PM", "5:00 – 5:30 PM"];
/** The next seven days after today. */
const DAYS = Array.from(
  { length: 7 },
  (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + i + 1),
);
const MIN_NAME = 2;

/** "Schedule a brand call" from the C36 header: book a call with a brand you're talking to. */
export function ScheduleBrandCallDialog({
  booked,
  onCancel,
  onSchedule,
}: {
  /** Calls already booked, so the same time can't be taken twice. */
  booked: UpcomingCall[];
  onCancel: () => void;
  onSchedule: (call: UpcomingCall) => void;
}) {
  const [brand, setBrand] = useState("");
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(SLOTS[0]);
  const [duration, setDuration] = useState<"15 min" | "30 min">("30 min");
  const ids = { brand: useId(), day: useId(), slot: useId() };
  const field =
    "mt-1.5 h-9 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-ink";
  const label = "block text-xs font-semibold text-heading";
  const name = brand.trim();
  const taken = booked.some((c) => sameDay(c.date, DAYS[day]) && c.time === slot);

  return (
    <Modal
      title="Schedule a brand call"
      subtitle="Set up a call with a brand you're already talking to. They get an invite by email."
      onClose={onCancel}
      footer={
        <>
          <Button variant="outline" size="sm" fullWidth={false} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            size="sm"
            fullWidth={false}
            disabled={name.length < MIN_NAME || taken}
            onClick={() =>
              onSchedule({
                id: `brand-${name.toLowerCase()}-${DAYS[day].getDate()}-${slot}`,
                audience: "brand",
                name,
                kind: "Video",
                duration,
                price: 0,
                date: DAYS[day],
                time: slot,
              })
            }
          >
            Schedule call
          </Button>
        </>
      }
    >
      <label htmlFor={ids.brand} className={label}>
        Brand
      </label>
      <input
        id={ids.brand}
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        placeholder="e.g. Zomato"
        className={field}
      />
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor={ids.day} className={label}>
            Day
          </label>
          <select
            id={ids.day}
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
            className={field}
          >
            {DAYS.map((d, i) => (
              <option key={i} value={i}>
                {shortDate(d)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.slot} className={label}>
            Time
          </label>
          <select
            id={ids.slot}
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className={field}
          >
            {SLOTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      {taken && (
        <div className="mt-2">
          <FieldError>You already have a call at this time. Pick another day or time.</FieldError>
        </div>
      )}
      <fieldset className="mt-4">
        <legend className={label}>Length</legend>
        <div className="mt-1.5 flex gap-2">
          {(["15 min", "30 min"] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={duration === d}
              onClick={() => setDuration(d)}
              className={`rounded-full border px-3 py-1.5 text-xs ${duration === d ? "border-ink bg-ink text-white" : "border-line text-heading"}`}
            >
              {d}
            </button>
          ))}
        </div>
      </fieldset>
    </Modal>
  );
}
