import Link from "next/link";
import { ExternalIcon, HandshakeIcon } from "@/components/ui/Icons";
import { REQUESTS } from "@/mocks/bookings";
import { rupees } from "../model";

const SAMPLE = REQUESTS[0];

const STEPS = [
  {
    title: "Set your hours & prices",
    body: "Pick when people can book you and what each call costs — all on one page.",
    href: "/bookings/availability",
    action: "Set hours & prices",
  },
  {
    title: "Let AI take brand calls",
    body: "Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.",
    optional: true,
    action: "Coming soon",
  },
];

/** The request card floating in the hero: what a booking will look like. */
function SampleRequest() {
  return (
    <div className="w-[300px] rotate-[3deg] rounded-2xl bg-white p-4 text-ink shadow-card">
      <div className="flex items-start gap-2.5">
        <span className="grid size-6 place-items-center rounded-full bg-chip text-[9px] font-semibold">
          {SAMPLE.name[0]}
        </span>
        <span className="flex-1">
          <span className="block text-[13px] font-semibold">{SAMPLE.name}</span>
          <span className="block text-[10px] text-body">
            {SAMPLE.kind} · {SAMPLE.duration} · Thu {SAMPLE.start}
          </span>
        </span>
        <span className="text-[13px] font-semibold">{rupees(SAMPLE.price)}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-medium">
        <span className="rounded-lg border border-line py-1.5 text-center">Decline</span>
        <span className="rounded-lg bg-ink py-1.5 text-center text-white">Accept</span>
      </div>
    </div>
  );
}

/** "Landing Page for first time users": shown until the creator saves their availability. */
export function BookingsWelcome() {
  return (
    <div className="px-8 py-7">
      <h1 className="text-[22px] font-semibold text-heading">Bookings</h1>
      <p className="mt-1 text-[13px] text-muted">Get booked for 1:1 calls by fans and brands.</p>

      <section
        aria-labelledby="welcome-heading"
        className="relative mt-4 overflow-hidden rounded-2xl bg-ink px-9 py-10 text-white"
      >
        <div className="relative z-10 max-w-[520px]">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-white/70 uppercase">
            Bookings · 1:1 calls
          </p>
          <h2 id="welcome-heading" className="mt-4 text-[32px] leading-tight font-semibold">
            Get paid for your time,
            <br /> and let brands come to you
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
            the hours and prices — and approve every request.
          </p>
          <Link
            href="/bookings/availability"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-ink hover:bg-white/90"
          >
            Set up bookings <ExternalIcon width={14} height={14} />
          </Link>
          <p className="mt-4 text-xs text-white/50">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        <div aria-hidden className="absolute top-1/2 right-6 hidden -translate-y-1/2 lg:block">
          <div className="relative grid size-[460px] place-items-center">
            {[460, 330, 200].map((size) => (
              <span
                key={size}
                className="absolute rounded-full border border-white/10"
                style={{ width: size, height: size }}
              />
            ))}
            <div className="relative -mt-16">
              <SampleRequest />
              <span className="absolute -right-2 -bottom-12 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-ink">
                <HandshakeIcon width={12} height={12} /> Nike wants a collab call
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="steps-heading"
        className="mt-5 overflow-hidden rounded-2xl border border-line bg-white"
      >
        <div className="flex items-center justify-between border-b border-line px-8 py-4">
          <h2
            id="steps-heading"
            className="text-xs font-semibold tracking-[0.15em] text-body uppercase"
          >
            Get started · 2 steps · 1 optional
          </h2>
          <p className="flex items-center gap-3 text-xs text-body">
            <span aria-hidden className="flex gap-1">
              <span className="h-1 w-8 rounded-full bg-line" />
              <span className="h-1 w-8 rounded-full bg-line" />
            </span>
            0 of 2 done
          </p>
        </div>
        <ol className="grid md:grid-cols-2">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col items-start border-line px-8 py-7 md:not-last:border-r"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-field text-sm font-semibold text-heading">
                {i + 1}
              </span>
              <h3 className="mt-4 flex items-center gap-2 text-base font-semibold text-heading">
                {step.title}
                {step.optional && (
                  <span className="rounded-full bg-field px-2.5 py-0.5 text-[11px] font-medium text-body">
                    Optional
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm text-body">{step.body}</p>
              {step.href ? (
                <Link
                  href={step.href}
                  className="mt-5 flex h-9 items-center rounded-lg bg-ink px-4 text-[13px] font-medium text-white"
                >
                  {step.action}
                </Link>
              ) : (
                <span className="mt-5 flex h-9 items-center rounded-lg border border-line px-4 text-[13px] font-medium text-muted">
                  {step.action}
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
