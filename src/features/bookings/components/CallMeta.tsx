import { VideoIcon, VoiceIcon } from "@/components/ui/Icons";
import type { CallKind } from "../model";

export function KindIcon({ kind, size = 12 }: { kind: CallKind; size?: number }) {
  const Icon = kind === "Video" ? VideoIcon : VoiceIcon;
  return <Icon width={size} height={size} />;
}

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

export function RespondBadge({ hours }: { hours: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e5] px-2 py-0.5 text-[11px] font-medium text-[#c2620a]">
      <span aria-hidden>◷</span> Respond in {hours}
    </span>
  );
}
