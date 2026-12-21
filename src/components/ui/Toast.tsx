"use client";

import { useEffect } from "react";
import { CheckIcon } from "./Icons";

export type ToastMessage = {
  text: string;
  action?: { label: string; run: () => void };
};

/** The green status pill at the bottom of the page. It hides itself after a few seconds. */
export function Toast({ toast, onDone }: { toast: ToastMessage | null; onDone: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDone, 6000);
    return () => clearTimeout(timer);
  }, [toast, onDone]);

  if (!toast) return null;
  return (
    <div
      role="status"
      className="fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1f9d55] px-4 py-2 text-sm font-medium text-white shadow-card"
    >
      <CheckIcon width={14} height={14} />
      <span>{toast.text}</span>
      {toast.action && (
        <button
          type="button"
          onClick={() => {
            toast.action?.run();
            onDone();
          }}
          className="ml-1 font-semibold underline-offset-2 hover:underline"
        >
          {toast.action.label}
        </button>
      )}
    </div>
  );
}
