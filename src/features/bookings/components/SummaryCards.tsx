import { CalendarIcon, ClockIcon, RupeeIcon } from "@/components/ui/Icons";
import { EARNED } from "@/mocks/bookings";
import {
  relativeDay,
  rupees,
  startTime,
  thisWeek,
  type CallRequest,
  type UpcomingCall,
} from "../model";

const pad = (n: number) => String(n).padStart(2, "0");

/** C32: the three counters above the next-call card. */
export function SummaryCards({
  requests,
  upcoming,
}: {
  requests: CallRequest[];
  upcoming: UpcomingCall[];
}) {
  const fans = requests.filter((r) => r.audience === "fan").length;
  const brands = requests.length - fans;
  const week = thisWeek(upcoming);
  const next = upcoming[0];

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl border border-line bg-white p-3">
        <p className="flex items-center gap-1.5 text-[11px] text-muted">
          <ClockIcon width={12} height={12} /> Needs your response
        </p>
        <p className="mt-1 text-xl font-semibold text-heading">{pad(requests.length)}</p>
        <p className="text-[11px] text-muted">
          {fans} from fans · {brands} from brands
        </p>
      </div>
      <div className="rounded-xl border border-line bg-white p-3">
        <p className="flex items-center gap-1.5 text-[11px] text-muted">
          <CalendarIcon width={12} height={12} /> Upcoming this week
        </p>
        <p className="mt-1 text-xl font-semibold text-heading">{pad(week.length)}</p>
        <p className="text-[11px] text-muted">
          {next ? `Next: ${relativeDay(next.date)}, ${startTime(next.time)}` : "Nothing booked"}
        </p>
      </div>
      <div className="col-span-2 rounded-xl border border-line bg-white p-3">
        <p className="flex items-center gap-1.5 text-[11px] text-muted">
          <RupeeIcon width={12} height={12} /> Earned from calls · {EARNED.month}
        </p>
        <p className="mt-1 text-xl font-semibold text-heading">{rupees(EARNED.amount)}</p>
        <p className="text-[11px] text-[#1f9d55]">{EARNED.change}</p>
      </div>
    </div>
  );
}
