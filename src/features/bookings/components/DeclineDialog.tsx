"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ShieldIcon } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { DECLINE_REASONS, firstName, rupees, shortDate, type CallRequest } from "../model";

export type Decline = { reason: string; message: string; sendLink: boolean };
const MAX_MESSAGE = 300;

/**
 * C36: decline a request with a reason and an optional message. Fans see the refund notice;
 * brands are told no payment is taken.
 */
export function DeclineDialog({
  request,
  onCancel,
  onConfirm,
}: {
  request: CallRequest;
  onCancel: () => void;
  onConfirm: (decline: Decline) => void;
}) {
  const [reason, setReason] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const messageId = useId();
  const first = firstName(request.name);

  return (
    <Modal
      title={`Decline ${first}'s request?`}
      subtitle={`${shortDate(request.date)} · ${request.start} · ${request.kind} · ${request.duration} · ${rupees(request.price)}`}
      onClose={onCancel}
      width="max-w-[460px]"
      footer={
        <>
          <Button variant="outline" size="sm" fullWidth={false} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            fullWidth={false}
            disabled={!reason}
            onClick={() => reason && onConfirm({ reason, message, sendLink })}
          >
            Decline request
          </Button>
        </>
      }
    >
      <fieldset>
        <legend className="text-xs font-semibold text-heading">Reason</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {DECLINE_REASONS.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={reason === r}
              onClick={() => setReason(r)}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                reason === r
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-heading hover:bg-field"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </fieldset>

      <label htmlFor={messageId} className="mt-5 block text-xs font-semibold text-heading">
        Message for {first} <span className="font-normal text-muted">(optional)</span>
      </label>
      <p className="text-[11px] text-muted">{first} will see this. A short note on why helps.</p>
      <div className="mt-2 rounded-lg border border-line px-3 py-2 focus-within:border-ink">
        <textarea
          id={messageId}
          rows={3}
          maxLength={MAX_MESSAGE}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={`e.g. "So sorry ${first}, I'm travelling that day — would love to chat another time!"`}
          className="w-full resize-none text-sm outline-none placeholder:text-disabled-text"
        />
        <p className="text-right text-[11px] text-muted">
          {message.length} / {MAX_MESSAGE}
        </p>
      </div>

      <label className="mt-4 flex items-start gap-2">
        <input
          type="checkbox"
          checked={sendLink}
          onChange={(e) => setSendLink(e.target.checked)}
          className="mt-0.5 size-4 accent-ink"
        />
        <span>
          <span className="block text-xs font-semibold text-heading">
            Send my booking link so {first} can pick another time
          </span>
          <span className="block text-[11px] text-muted">
            They&apos;ll see your open times for the next 30 days.
          </span>
        </span>
      </label>

      <p className="mt-4 flex items-center gap-2 rounded-lg bg-field px-3 py-2 text-[11px] text-body">
        <ShieldIcon width={13} height={13} />
        {request.audience === "brand"
          ? `${first} is told you passed. No payment is taken, and the slot opens up for others.`
          : `${first} gets ${rupees(request.price)} back automatically. The slot opens up for others.`}
      </p>
    </Modal>
  );
}
