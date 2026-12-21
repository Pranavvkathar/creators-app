"use client";

import { ExternalIcon, GlobeIcon } from "@/components/ui/Icons";
import { CREATOR } from "@/mocks/bookings";

/** C36 right column: the shareable booking link. */
export function BookingLinkCard({ onCopied }: { onCopied: () => void }) {
  return (
    <section aria-label="Your booking link" className="rounded-xl border border-line bg-white p-4">
      <h2 className="text-[13px] font-semibold text-heading">Your booking link</h2>
      <p className="mt-1 text-[11px] text-muted">
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same
        hours and tell us who they are when booking.
      </p>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-line bg-field py-1 pr-1 pl-2.5">
        <GlobeIcon width={13} height={13} className="text-muted" />
        <span className="flex-1 truncate text-xs font-medium text-heading">{CREATOR.link}</span>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(`https://${CREATOR.link}`);
            onCopied();
          }}
          className="h-7 rounded-md border border-line bg-white px-2.5 text-xs font-medium text-heading hover:bg-field"
        >
          Copy
        </button>
      </div>
      <a
        href={`https://${CREATOR.link}`}
        target="_blank"
        rel="noreferrer"
        className="mt-2 flex w-fit items-center gap-1 text-xs font-medium text-heading hover:underline"
      >
        <ExternalIcon width={12} height={12} /> Preview booking page
      </a>
    </section>
  );
}
