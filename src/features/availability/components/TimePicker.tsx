"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "@/components/ui/Icons";
import { Popover } from "@/components/ui/Popover";
import { formatTime } from "../schedule";

/** C25: a time dropdown. Times that clash with the day's other hours are greyed out. */
export function TimePicker({
  label,
  value,
  options,
  isBlocked,
  onChange,
  defaultOpen = false,
}: {
  label: string;
  value: number;
  options: number[];
  isBlocked: (time: number) => boolean;
  onChange: (time: number) => void;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const listId = useId();
  const selected = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) selected.current?.scrollIntoView?.({ block: "center" });
  }, [open]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen(!open)}
        className={`flex h-8 items-center gap-1.5 rounded-md border bg-white px-2 text-xs text-heading ${
          open ? "border-ink" : "border-line"
        }`}
      >
        {formatTime(value)}
        <ChevronDownIcon width={12} height={12} className="text-muted" />
      </button>
      {open && (
        <Popover
          label={label}
          onClose={() => setOpen(false)}
          className="top-full left-0 mt-1 w-40 p-1"
        >
          <div id={listId} role="listbox" aria-label={label} className="max-h-48 overflow-y-auto">
            {options.map((t) => {
              const blocked = isBlocked(t);
              const isSelected = t === value;
              return (
                <button
                  key={t}
                  ref={isSelected ? selected : undefined}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={blocked}
                  onClick={() => {
                    onChange(t);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-xs ${
                    blocked
                      ? "text-disabled-text"
                      : isSelected
                        ? "bg-field font-semibold text-heading"
                        : "text-heading hover:bg-field"
                  }`}
                >
                  {formatTime(t)}
                  {blocked && <span className="text-[10px]">In use</span>}
                  {isSelected && <CheckIcon width={12} height={12} />}
                </button>
              );
            })}
          </div>
          <p className="border-t border-line px-2 pt-1.5 pb-1 text-[10px] text-muted">
            Times already in your hours are greyed out.
          </p>
        </Popover>
      )}
    </div>
  );
}
