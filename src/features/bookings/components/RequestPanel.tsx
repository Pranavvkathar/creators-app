"use client";

import { useEffect, useId } from "react";
import { Button } from "@/components/ui/Button";
import { CalendarIcon, CloseIcon, RupeeIcon, VideoIcon, VoiceIcon } from "@/components/ui/Icons";
import { firstName, rupees, shortDate, type CallRequest } from "../model";
import { RespondBadge } from "./CallMeta";

/** C23: the side panel opened by "View details" on a request. */
export function RequestPanel({
  request,
  onClose,
  onDecline,
  onAccept,
}: {
  request: CallRequest;
  onClose: () => void;
  onDecline: () => void;
  onAccept: () => void;
}) {
  const titleId = useId();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const first = firstName(request.name);
  const rows = [
    {
      icon: request.kind === "Video" ? VideoIcon : VoiceIcon,
      label: "Call",
      value: `${request.kind} call · ${request.duration}`,
    },
    {
      icon: CalendarIcon,
      label: "When",
      value: `${shortDate(request.date)} · ${request.time} IST`,
      note: request.note,
    },
    {
      icon: RupeeIcon,
      label: request.audience === "brand" ? "Offer" : "Payment",
      value:
        request.audience === "brand"
          ? `${rupees(request.price)} for the call`
          : `${rupees(request.price)} paid`,
      note:
        request.audience === "brand"
          ? `Paid by ${first} after the call. Nothing is charged if you decline.`
          : `Held safely until you accept. Refunded to ${first} automatically if you decline.`,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/20"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute top-0 right-0 flex h-full w-full max-w-[400px] flex-col bg-white shadow-card"
      >
        <header className="flex items-start gap-3 border-b border-line p-5">
          <span className="grid size-10 place-items-center rounded-full bg-chip text-sm font-semibold">
            {request.name[0]}
          </span>
          <div className="flex-1">
            <h2 id={titleId} className="text-[15px] font-semibold text-heading">
              {request.name}
            </h2>
            <p className="text-xs text-muted">
              {request.handle} · {request.since}
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="rounded-full bg-field px-2 py-0.5 text-[11px] text-body">
                {request.context}
              </span>
              <RespondBadge hours={request.respondIn} />
            </div>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="text-muted">
            <CloseIcon />
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {rows.map(({ icon: Icon, label, value, note }) => (
            <div key={label} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-field text-body">
                <Icon width={14} height={14} />
              </span>
              <div>
                <p className="text-[11px] text-muted">{label}</p>
                <p className="text-sm font-semibold text-heading">{value}</p>
                {note && <p className="mt-0.5 text-xs text-muted">{note}</p>}
              </div>
            </div>
          ))}
          <div className="rounded-lg bg-field p-3">
            <p className="text-[11px] text-muted">Message from {first}</p>
            <p className="mt-1 text-sm text-heading">&ldquo;{request.message}&rdquo;</p>
          </div>
        </div>

        <footer className="flex justify-end gap-2 border-t border-line p-4">
          <Button variant="dangerOutline" size="sm" fullWidth={false} onClick={onDecline}>
            Decline
          </Button>
          <Button size="sm" fullWidth={false} onClick={onAccept}>
            Accept
          </Button>
        </footer>
      </aside>
    </div>
  );
}
