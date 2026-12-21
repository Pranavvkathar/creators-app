import { Button } from "@/components/ui/Button";
import { ChevronRightIcon, SparkleIcon } from "@/components/ui/Icons";
import type { CallPhase } from "@/features/calls/useCallPhase";
import { firstName, startTime, type UpcomingCall } from "../model";

const copyFor = (phase: CallPhase, name: string) =>
  ({
    later: {
      tag: "Next call",
      when: "in 2h 15m",
      help: "You can join 10 minutes before the call.",
    },
    soon: {
      tag: "Next call",
      when: "in 8 min",
      help: `Check your camera and mic in the lobby before ${name} joins.`,
    },
    live: { tag: "Live now", when: "Started 2 min ago", help: `${name} is waiting for you.` },
  })[phase];

/** The lobby card for today's call; without one, just the AI agent card. */
export function NextCallCard({
  call,
  phase,
  onJoin,
}: {
  call: UpcomingCall | null;
  phase: CallPhase;
  onJoin: () => void;
}) {
  if (!call) return <AgentCard />;
  const copy = copyFor(phase, firstName(call.name));
  return (
    <div className="space-y-3">
      <section aria-label="Next call" className="rounded-xl bg-ink p-4 text-white">
        <div className="flex items-center justify-between text-[11px]">
          <span
            className={`rounded-full px-2 py-0.5 ${phase === "live" ? "bg-error/20 text-error-light" : "bg-white/10 text-white/70"}`}
          >
            {copy.tag}
          </span>
          <span className="text-white/70">{copy.when}</span>
        </div>
        <div className="mt-3 flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-white/10 text-xs font-semibold">
            {call.name[0]}
          </span>
          <div>
            <p className="text-sm font-semibold">{call.name}</p>
            <p className="text-[11px] text-white/60">
              Today · {startTime(call.time)} · {call.kind} · {call.duration}
            </p>
          </div>
        </div>
        {phase === "later" && (
          <button
            type="button"
            disabled
            className="mt-3 h-8 w-full rounded-lg bg-white/10 text-[13px] font-medium text-white/70"
          >
            Opens at 3:50 PM
          </button>
        )}
        {phase === "soon" && (
          <button
            type="button"
            onClick={onJoin}
            className="mt-3 h-8 w-full rounded-lg bg-white text-[13px] font-medium text-ink"
          >
            Join call
          </button>
        )}
        {phase === "live" && (
          <Button variant="danger" size="sm" className="mt-3" onClick={onJoin}>
            Join now
          </Button>
        )}
        <p className="mt-2 text-[11px] text-white/50">{copy.help}</p>
      </section>

      <AgentCard />
    </div>
  );
}

function AgentCard() {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 text-xs">
      <SparkleIcon width={14} height={14} className="shrink-0 text-heading" />
      <p className="flex-1 font-medium text-heading">
        Your AI agent spoke with 2 brands — Zomato and Lenskart
      </p>
      <button type="button" className="flex shrink-0 items-center font-medium text-heading">
        View all <ChevronRightIcon width={12} height={12} />
      </button>
    </div>
  );
}
