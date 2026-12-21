"use client";

import { useRouter } from "next/navigation";
import { BackIcon } from "@/components/ui/Icons";

/** Back arrow plus the grey "aanya@example.com · Edit" bar from 3b, 3c and recovery. */
export function IdentityChip({ value, editHref }: { value: string; editHref: string }) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={() => router.back()}
        aria-label="Back"
        className="-ml-1 w-fit p-1 text-heading"
      >
        <BackIcon width={18} height={18} />
      </button>
      <div className="flex h-12 items-center justify-between rounded-[10px] bg-chip px-4 text-sm">
        <span className="truncate text-body">{value}</span>
        <button
          type="button"
          onClick={() => router.push(editHref)}
          className="font-semibold text-heading"
        >
          Edit
        </button>
      </div>
    </div>
  );
}
