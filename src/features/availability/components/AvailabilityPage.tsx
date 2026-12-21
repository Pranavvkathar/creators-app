"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import {
  BackIcon,
  CalendarIcon,
  CloseIcon,
  ExternalIcon,
  GlobeIcon,
  RupeeIcon,
} from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { Toast, type ToastMessage } from "@/components/ui/Toast";
import { useBookings } from "@/features/bookings/store";
import { usePersistedState } from "@/lib/persisted";
import { DEFAULT_UNAVAILABLE, DEFAULT_WEEK } from "@/mocks/availability";
import { CREATOR } from "@/mocks/bookings";
import {
  RECOMMENDED_RULES,
  RULE_OPTIONS,
  formatSpan,
  rangeError,
  sameWeek,
  type Rules,
  type UnavailableDays,
  type Week,
} from "../schedule";
import { UnavailableDaysDialog } from "./UnavailableDaysDialog";
import { WeeklyHours } from "./WeeklyHours";

type Saved = { week: Week; unavailable: UnavailableDays[]; rules: Rules };
type Tab = "availability" | "pricing";
/** Where the user tried to go with unsaved changes: another page or the Pricing tab. */
type Leaving = { kind: "page"; href: string } | { kind: "tab" };

const SAVE_DELAY = 900;
const INITIAL: Saved = {
  week: DEFAULT_WEEK,
  unavailable: DEFAULT_UNAVAILABLE,
  rules: RECOMMENDED_RULES,
};
const PRICES = { video: 1500, voice: 800 };
const TIME_ZONES = ["Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)"];

function Card({ title, help, children }: { title: string; help?: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-line bg-white p-4">
      <h2 className="text-sm font-semibold text-heading">{title}</h2>
      {help && <p className="mt-1 text-[11px] text-muted">{help}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

function RuleSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <label htmlFor={id} className="text-xs text-body">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-7 rounded-md border border-line bg-white px-2 text-xs text-heading"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

/** C5 and its states (C25–C42): weekly hours, unavailable days and booking rules. */
export function AvailabilityPage() {
  const router = useRouter();
  const [bookings, setBookings, bookingsLoaded] = useBookings();
  // What was last saved lives in localStorage; edits stay in a draft until Save.
  const [saved, setSaved] = usePersistedState("availability", INITIAL);
  const [timeZone, setTimeZone] = usePersistedState("time-zone", TIME_ZONES[0]);
  const [draft, setDraft] = useState<Partial<Saved>>({});
  const week = draft.week ?? saved.week;
  const unavailable = draft.unavailable ?? saved.unavailable;
  const rules = draft.rules ?? saved.rules;
  const setWeek = (next: Week) => setDraft((d) => ({ ...d, week: next }));
  const setUnavailable = (next: UnavailableDays[]) =>
    setDraft((d) => ({ ...d, unavailable: next }));
  const setRules = (next: Rules) => setDraft((d) => ({ ...d, rules: next }));
  /** A new creator hasn't saved yet: the defaults can be saved as they are. */
  const firstTime = bookingsLoaded && !bookings.setUp;
  const [tab, setTab] = useState<Tab>("availability");
  const [saving, setSaving] = useState(false);
  const [adding, setAdding] = useState(false);
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const clearToast = useCallback(() => setToast(null), []);

  const dirty =
    !sameWeek(week, saved.week) ||
    unavailable !== saved.unavailable ||
    JSON.stringify(rules) !== JSON.stringify(saved.rules);
  const invalid = week.some((d) => d.enabled && rangeError(d.ranges));

  // Closing or reloading the tab with unsaved changes asks the browser to confirm.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Any in-app link (the back link, the sidebar) asks first while there are unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const guard = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href^='/']");
      const href = link?.getAttribute("href");
      if (!href || href === window.location.pathname) return;
      e.preventDefault();
      setLeaving({ kind: "page", href });
    };
    document.addEventListener("click", guard, true);
    return () => document.removeEventListener("click", guard, true);
  }, [dirty]);

  const save = () =>
    new Promise<void>((resolve) => {
      setSaving(true);
      setTimeout(() => {
        setSaved({ week, unavailable, rules });
        setDraft({});
        setSaving(false);
        if (firstTime) {
          setBookings((b) => ({ ...b, setUp: true }));
          setToast({
            text: "Availability saved! You're ready to take bookings.",
            action: { label: "View bookings", run: () => router.push("/bookings") },
          });
        } else {
          setToast({ text: "Availability saved! Your booked calls stay as they are." });
        }
        resolve();
      }, SAVE_DELAY);
    });
  const discard = () => setDraft({});
  const go = (to: Leaving) => {
    setLeaving(null);
    if (to.kind === "page") router.push(to.href);
    else setTab("pricing");
  };
  const tryLeave = (to: Leaving) => (dirty ? setLeaving(to) : go(to));

  return (
    <div className="px-8 py-7 pb-24">
      <Link
        href="/bookings"
        className="flex w-fit items-center gap-1 text-xs text-muted hover:text-heading"
      >
        <BackIcon width={12} height={12} /> Bookings
      </Link>

      <header className="mt-2 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold text-heading">Availability &amp; pricing</h1>
          <p className="mt-1 text-[13px] text-muted">
            Set when people can book you, and what your calls cost.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex h-8 items-center gap-1.5 rounded-lg border border-line px-2 text-xs text-heading">
            <GlobeIcon width={13} height={13} />
            <span className="sr-only">Time zone</span>
            <select
              className="bg-transparent outline-none"
              value={timeZone}
              onChange={(e) => setTimeZone(e.target.value)}
            >
              {TIME_ZONES.map((zone) => (
                <option key={zone}>{zone}</option>
              ))}
            </select>
          </label>
          {tab === "availability" && (
            <Button
              size="sm"
              fullWidth={false}
              disabled={!(dirty || firstTime) || saving || invalid}
              onClick={save}
            >
              {saving ? "Saving…" : "Save availability"}
            </Button>
          )}
        </div>
      </header>

      <div
        role="tablist"
        aria-label="Settings"
        className="mt-4 flex w-fit gap-1 rounded-lg bg-field p-1"
      >
        {(
          [
            ["availability", "Availability", CalendarIcon],
            ["pricing", "Pricing", RupeeIcon],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => (id === "pricing" ? tryLeave({ kind: "tab" }) : setTab(id))}
            className={`flex h-7 items-center gap-1.5 rounded-md px-3 text-xs font-medium ${
              tab === id ? "bg-ink text-white" : "text-body hover:text-heading"
            }`}
          >
            <Icon width={13} height={13} /> {label}
          </button>
        ))}
      </div>

      {tab === "availability" ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <WeeklyHours week={week} onChange={setWeek} />

          <div className="space-y-4">
            <Card
              title="Unavailable days"
              help="No one can book you on these days. If your AI agent is on, it still takes brand calls."
            >
              <ul className="space-y-2">
                {unavailable.map((u) => (
                  <li key={u.id} className="flex items-center gap-3 rounded-lg bg-field px-3 py-2">
                    <span className="text-center leading-tight">
                      <span className="block text-[9px] text-muted uppercase">
                        {u.from.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                      <span className="block text-xs font-semibold">
                        {formatSpan(u.from, u.to)}
                      </span>
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-semibold text-heading">{u.note}</span>
                      <span className="block text-[11px] text-muted">Unavailable all day</span>
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${u.note}`}
                      onClick={() => setUnavailable(unavailable.filter((x) => x.id !== u.id))}
                      className="text-muted hover:text-heading"
                    >
                      <CloseIcon width={12} height={12} />
                    </button>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => setAdding(true)}>
                Add unavailable days
              </Button>
            </Card>

            <Card title="Booking rules" help="Recommended settings — most creators keep these.">
              <RuleSelect
                label="Break between calls"
                value={rules.breakBetween}
                options={RULE_OPTIONS.breakBetween}
                onChange={(breakBetween) => setRules({ ...rules, breakBetween })}
              />
              <RuleSelect
                label="Notice before a booking"
                value={rules.notice}
                options={RULE_OPTIONS.notice}
                onChange={(notice) => setRules({ ...rules, notice })}
              />
              <RuleSelect
                label="Book up to"
                value={rules.bookUpTo}
                options={RULE_OPTIONS.bookUpTo}
                onChange={(bookUpTo) => setRules({ ...rules, bookUpTo })}
              />
              <button
                type="button"
                onClick={() => setRules(RECOMMENDED_RULES)}
                className="mt-1 text-xs font-medium text-heading hover:underline"
              >
                Reset to recommended
              </button>
            </Card>

            <Card
              title="Barter collaborations"
              help="Whether brands can offer you a product exchange deal instead of a paid one — based on your Instagram follower count."
            >
              <p className="text-xs font-semibold text-heading">
                ● Available to you — under 10,000 Instagram followers
              </p>
              <p className="mt-1 text-[11px] text-muted">
                You&apos;ll be asked before any barter call is booked.
              </p>
            </Card>
          </div>
        </div>
      ) : (
        <PricingTab />
      )}

      <div className="fixed right-6 bottom-6 flex items-center gap-3 rounded-full border border-line bg-white py-1.5 pr-1.5 pl-4 shadow-card">
        <GlobeIcon width={14} height={14} className="text-muted" />
        <span className="leading-tight">
          <span className="block text-[10px] text-muted">Your booking page</span>
          <span className="block text-xs font-semibold text-heading">{CREATOR.link}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(`https://${CREATOR.link}`);
            setToast({ text: "Link copied" });
          }}
          className="h-7 rounded-full px-3 text-xs font-medium text-heading hover:bg-field"
        >
          Copy
        </button>
        <a
          href={`https://${CREATOR.link}`}
          target="_blank"
          rel="noreferrer"
          className="flex h-7 items-center gap-1 rounded-full bg-ink px-3 text-xs font-medium text-white"
        >
          <ExternalIcon width={12} height={12} /> Open
        </a>
      </div>

      {adding && (
        <UnavailableDaysDialog
          booked={bookings.setUp ? bookings.upcoming : []}
          existing={unavailable}
          onCancel={() => setAdding(false)}
          onAdd={(days) => {
            setUnavailable([
              ...unavailable,
              { ...days, id: `${days.from.getTime()}-${days.to.getTime()}` },
            ]);
            setAdding(false);
          }}
        />
      )}

      {leaving && (
        <Modal
          title="Save changes to availability?"
          subtitle={
            leaving.kind === "tab"
              ? "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
              : "You changed your weekly hours. If you leave now, these changes won't be saved."
          }
          onClose={() => setLeaving(null)}
          showClose={false}
          width="max-w-[380px]"
        >
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                discard();
                go(leaving);
              }}
            >
              Discard
            </Button>
            <Button
              size="sm"
              disabled={saving || invalid}
              onClick={async () => {
                await save();
                go(leaving);
              }}
            >
              {saving ? "Saving…" : leaving.kind === "tab" ? "Save availability" : "Save and leave"}
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setLeaving(null)}
            className="mx-auto mt-3 block text-xs font-medium text-heading hover:underline"
          >
            {leaving.kind === "tab" ? "Stay on Availability" : "Keep editing"}
          </button>
        </Modal>
      )}

      <Toast toast={toast} onDone={clearToast} />
    </div>
  );
}

/** The Pricing tab isn't in the provided frames, so it holds just the two call prices. */
function PricingTab() {
  const [prices, setPrices] = usePersistedState("prices", PRICES);
  const rows = [
    { key: "video" as const, label: "Video call", length: "30 min" },
    { key: "voice" as const, label: "Voice call", length: "15 min" },
  ];
  return (
    <section className="mt-4 max-w-[560px] rounded-xl border border-line bg-white p-5">
      <h2 className="text-sm font-semibold text-heading">Call prices</h2>
      <p className="mt-1 text-xs text-muted">
        Fans pay this when they book. You get paid after the call.
      </p>
      <div className="mt-3 divide-y divide-line">
        {rows.map((row) => (
          <label key={row.key} className="flex items-center justify-between py-3">
            <span>
              <span className="block text-[13px] font-medium text-heading">{row.label}</span>
              <span className="block text-[11px] text-muted">{row.length}</span>
            </span>
            <span className="flex h-8 items-center rounded-md border border-line px-2 text-sm">
              ₹
              <input
                type="number"
                min={0}
                value={prices[row.key]}
                onChange={(e) => setPrices({ ...prices, [row.key]: Number(e.target.value) })}
                className="w-20 pl-1 outline-none"
              />
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}
