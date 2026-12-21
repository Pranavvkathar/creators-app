import { Button } from "@/components/ui/Button";
import { CalendarIcon, ChevronRightIcon, ClockIcon } from "@/components/ui/Icons";
import { rupees, shortDate, type CallRequest } from "../model";
import { Avatar, KindIcon, RespondBadge } from "./CallMeta";

/** One request under "Needs your response", with View details, Decline and Accept. */
export function RequestCard({
  request,
  onView,
  onDecline,
  onAccept,
}: {
  request: CallRequest;
  onView: () => void;
  onDecline: () => void;
  onAccept: () => void;
}) {
  return (
    <article
      aria-label={`Request from ${request.name}`}
      className="rounded-xl border border-line bg-white p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold text-heading">
            <Avatar name={request.name} />
            {request.name}
            <span className="flex items-center gap-1 text-[11px] font-normal text-muted">
              <KindIcon kind={request.kind} />{" "}
              {request.audience === "brand" ? "Brand call" : request.kind} · {request.duration}
            </span>
          </p>
          <p className="mt-1 pl-8 text-xs text-muted">
            {request.handle} · {request.context}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <p className="text-[15px] font-semibold text-heading">{rupees(request.price)}</p>
          <RespondBadge hours={request.respondIn} />
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-body">
        <CalendarIcon width={12} height={12} />
        {shortDate(request.date)} · {request.time}
      </p>
      {request.note && (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-field px-2 py-1 text-[11px] text-body">
          <ClockIcon width={11} height={11} />
          {request.note}
        </p>
      )}

      <p className="mt-2 truncate text-xs text-body italic">&ldquo;{request.message}&rdquo;</p>

      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onView}
          className="flex items-center gap-1 text-xs font-medium text-heading hover:underline"
        >
          View details <ChevronRightIcon width={12} height={12} />
        </button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" fullWidth={false} onClick={onDecline}>
            Decline
          </Button>
          <Button size="sm" fullWidth={false} onClick={onAccept}>
            Accept
          </Button>
        </div>
      </div>
    </article>
  );
}
