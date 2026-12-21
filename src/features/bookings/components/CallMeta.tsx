import { VideoIcon, VoiceIcon } from "@/components/ui/Icons";
import type { CallKind } from "../model";

/** Camera or phone icon for a video or voice call. */
export function KindIcon({ kind, size = 12 }: { kind: CallKind; size?: number }) {
  const Icon = kind === "Video" ? VideoIcon : VoiceIcon;
  return <Icon width={size} height={size} />;
}

/** A round placeholder avatar with the person's initial. */
export function Avatar({ name, size = "size-6" }: { name: string; size?: string }) {
  return (
    <span
      aria-hidden
      className={`grid ${size} shrink-0 place-items-center rounded-full bg-chip text-[11px] font-semibold text-heading`}
    >
      {name[0]}
    </span>
  );
}

/** The orange "Respond in 22h" badge on a request. */
export function RespondBadge({ hours }: { hours: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-[11px] font-medium text-warning">
      <span aria-hidden>◷</span> Respond in {hours}
    </span>
  );
}
